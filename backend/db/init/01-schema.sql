-- Crown Eclipse Battle System Database Schema
-- PostgreSQL database initialization script

-- Enable UUID extension for unique IDs
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create ENUM types for better data integrity
CREATE TYPE tier_level AS ENUM ('ember', 'oathbound', 'vowguard', 'ascendant', 'disciple', 'great_one');
CREATE TYPE character_role AS ENUM ('tank', 'speedster', 'precision', 'hybrid', 'glass_cannon', 'all_rounder');
CREATE TYPE weapon_class AS ENUM ('light', 'medium', 'heavy', 'extreme');
CREATE TYPE damage_type AS ENUM ('blunt', 'pierce', 'hybrid');

-- Tiers reference table
CREATE TABLE tiers (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name tier_level UNIQUE NOT NULL,
    display_name VARCHAR(50) NOT NULL,
    description TEXT,
    min_spd_mph INTEGER NOT NULL,
    max_spd_mph INTEGER NOT NULL,
    min_str_lbf INTEGER NOT NULL,
    max_str_lbf INTEGER NOT NULL,
    min_def_lbf INTEGER NOT NULL,
    max_def_lbf INTEGER NOT NULL,
    min_cut_res_psi INTEGER NOT NULL,
    max_cut_res_psi INTEGER NOT NULL,
    min_rea_ms INTEGER NOT NULL,
    max_rea_ms INTEGER NOT NULL,
    min_int_ops INTEGER NOT NULL,
    max_int_ops INTEGER NOT NULL,
    min_wis_cjp INTEGER NOT NULL,
    max_wis_cjp INTEGER NOT NULL,
    min_vrt_percent INTEGER NOT NULL,
    max_vrt_percent INTEGER NOT NULL,
    min_end_percent INTEGER NOT NULL,
    max_end_percent INTEGER NOT NULL,
    min_dur_kj DECIMAL(10,3) NOT NULL,
    max_dur_kj DECIMAL(10,3) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Characters table - core entity
CREATE TABLE characters (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(100) NOT NULL,
    tier tier_level NOT NULL,
    role character_role NOT NULL,
    
    -- Physical Stats
    spd_mph INTEGER NOT NULL CHECK (spd_mph > 0),
    spd_ft_per_6s INTEGER GENERATED ALWAYS AS (spd_mph * 88 / 10) STORED, -- Convert mph to ft/6s
    str_lbf INTEGER NOT NULL CHECK (str_lbf > 0),
    str_kn DECIMAL(10,3) GENERATED ALWAYS AS (str_lbf * 0.004448) STORED, -- Convert lbf to kN
    def_lbf INTEGER NOT NULL CHECK (def_lbf > 0),
    def_kn DECIMAL(10,3) GENERATED ALWAYS AS (def_lbf * 0.004448) STORED,
    cut_res_psi INTEGER NOT NULL CHECK (cut_res_psi > 0),
    rea_ms INTEGER NOT NULL CHECK (rea_ms > 0),
    
    -- Mental Stats
    int_ops INTEGER NOT NULL CHECK (int_ops > 0),
    wis_cjp INTEGER NOT NULL CHECK (wis_cjp > 0),
    
    -- Combat Stats
    vrt_percent INTEGER NOT NULL CHECK (vrt_percent >= 0 AND vrt_percent <= 100),
    end_percent INTEGER NOT NULL CHECK (end_percent >= 0 AND end_percent <= 100),
    dur_kj DECIMAL(10,3) NOT NULL CHECK (dur_kj > 0),
    
    -- Weapon Integration
    weapon_psi_min INTEGER NOT NULL CHECK (weapon_psi_min > 0),
    weapon_psi_max INTEGER NOT NULL CHECK (weapon_psi_max >= weapon_psi_min),
    
    -- Verity Information
    verity_name VARCHAR(100),
    verity_description TEXT,
    
    -- Calculated Stats
    mental_multiplier DECIMAL(10,3) GENERATED ALWAYS AS (1.0 + (int_ops::decimal / 100.0) + (wis_cjp::decimal / 1000.0)) STORED,
    intent_bonus DECIMAL(3,1) DEFAULT 1.0 CHECK (intent_bonus >= 0.1 AND intent_bonus <= 1.5),
    
    -- Special Traits
    special_traits TEXT[], -- Array of special abilities/traits
    
    -- Metadata
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    -- Constraints
    CONSTRAINT fk_character_tier FOREIGN KEY (tier) REFERENCES tiers(name) ON UPDATE CASCADE
);

-- Weapons table
CREATE TABLE weapons (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(100) NOT NULL,
    weapon_type VARCHAR(50) NOT NULL,
    weight_class weapon_class NOT NULL,
    damage_type damage_type NOT NULL,
    
    -- Physical Properties
    base_mass_lbs DECIMAL(10,3) NOT NULL CHECK (base_mass_lbs > 0),
    contact_area_sq_in DECIMAL(10,6), -- For PSI calculation, NULL for blunt-only weapons
    
    -- Damage Profile
    force_percent INTEGER NOT NULL CHECK (force_percent >= 0 AND force_percent <= 100),
    pierce_percent INTEGER NOT NULL CHECK (pierce_percent >= 0 AND pierce_percent <= 100),
    
    -- Scaling Factors
    str_scaling DECIMAL(3,1) NOT NULL DEFAULT 1.0,
    spd_scaling DECIMAL(3,1) NOT NULL DEFAULT 1.0,
    
    -- Requirements
    min_str_lbf INTEGER NOT NULL DEFAULT 0,
    min_spd_mph INTEGER NOT NULL DEFAULT 0,
    min_int_ops INTEGER NOT NULL DEFAULT 0,
    min_wis_cjp INTEGER NOT NULL DEFAULT 0,
    
    -- Synergy Notes
    int_synergy VARCHAR(20) DEFAULT 'moderate',
    wis_synergy VARCHAR(20) DEFAULT 'moderate',
    
    -- Example Stats
    example_psi INTEGER, -- Example PSI at standard wielder stats
    example_lbf INTEGER, -- Example force at standard wielder stats
    
    description TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    -- Ensure percentages add up to 100
    CONSTRAINT chk_damage_percent_total CHECK (force_percent + pierce_percent = 100)
);

-- Armor table
CREATE TABLE armor (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(100) NOT NULL,
    tier tier_level NOT NULL,
    armor_type VARCHAR(50) NOT NULL,
    
    -- Defense Stats
    def_lbf INTEGER NOT NULL CHECK (def_lbf > 0),
    cut_res_psi INTEGER NOT NULL CHECK (cut_res_psi > 0),
    
    -- Coverage and Properties
    coverage_areas VARCHAR(100)[], -- e.g., ['torso', 'head', 'arms']
    weight_lbs DECIMAL(6,2) NOT NULL CHECK (weight_lbs > 0),
    
    -- Special Properties
    special_resistances VARCHAR(50)[],
    penalties TEXT, -- Movement or other penalties
    
    description TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    CONSTRAINT fk_armor_tier FOREIGN KEY (tier) REFERENCES tiers(name) ON UPDATE CASCADE
);

-- Character Equipment Junction Table
CREATE TABLE character_equipment (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    character_id UUID NOT NULL,
    weapon_id UUID,
    armor_id UUID,
    is_active BOOLEAN DEFAULT true,
    equipped_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    CONSTRAINT fk_char_equipment_char FOREIGN KEY (character_id) REFERENCES characters(id) ON DELETE CASCADE,
    CONSTRAINT fk_char_equipment_weapon FOREIGN KEY (weapon_id) REFERENCES weapons(id) ON DELETE SET NULL,
    CONSTRAINT fk_char_equipment_armor FOREIGN KEY (armor_id) REFERENCES armor(id) ON DELETE SET NULL,
    
    -- Ensure at least one piece of equipment
    CONSTRAINT chk_has_equipment CHECK (weapon_id IS NOT NULL OR armor_id IS NOT NULL)
);

-- Combat Logs Table (for storing battle results/history)
CREATE TABLE combat_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    attacker_id UUID NOT NULL,
    defender_id UUID NOT NULL,
    
    -- Attack Details
    attack_str_lbf INTEGER NOT NULL,
    attack_psi INTEGER NOT NULL,
    attack_type damage_type NOT NULL,
    
    -- Defense Resolution
    def_blocked BOOLEAN NOT NULL,
    cut_res_blocked BOOLEAN NOT NULL,
    dodge_attempted BOOLEAN NOT NULL,
    dodge_successful BOOLEAN NOT NULL,
    
    -- Damage Resolution
    raw_damage INTEGER NOT NULL,
    end_mitigated_damage INTEGER NOT NULL,
    final_damage INTEGER NOT NULL,
    
    -- Context
    battle_description TEXT,
    occurred_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    CONSTRAINT fk_combat_attacker FOREIGN KEY (attacker_id) REFERENCES characters(id) ON DELETE CASCADE,
    CONSTRAINT fk_combat_defender FOREIGN KEY (defender_id) REFERENCES characters(id) ON DELETE CASCADE
);

-- Indexes for better performance
CREATE INDEX idx_characters_tier ON characters(tier);
CREATE INDEX idx_characters_role ON characters(role);
CREATE INDEX idx_characters_spd ON characters(spd_mph);
CREATE INDEX idx_characters_str ON characters(str_lbf);
CREATE INDEX idx_weapons_weight_class ON weapons(weight_class);
CREATE INDEX idx_weapons_damage_type ON weapons(damage_type);
CREATE INDEX idx_armor_tier ON armor(tier);
CREATE INDEX idx_character_equipment_character ON character_equipment(character_id);
CREATE INDEX idx_combat_logs_attacker ON combat_logs(attacker_id);
CREATE INDEX idx_combat_logs_defender ON combat_logs(defender_id);
CREATE INDEX idx_combat_logs_occurred ON combat_logs(occurred_at);

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Apply updated_at triggers
CREATE TRIGGER update_tiers_updated_at BEFORE UPDATE ON tiers FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_characters_updated_at BEFORE UPDATE ON characters FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_weapons_updated_at BEFORE UPDATE ON weapons FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_armor_updated_at BEFORE UPDATE ON armor FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Views for easier querying
CREATE VIEW character_full_stats AS
SELECT 
    c.*,
    t.display_name as tier_display_name,
    t.description as tier_description,
    -- Calculate derived dodge score
    (10000.0 / c.rea_ms + c.spd_mph) as dodge_score,
    -- Calculate foresight (if applicable)
    CASE 
        WHEN c.tier = 'great_one' THEN LEAST(99, (c.rea_ms + c.int_ops + c.wis_cjp) / 3)
        WHEN c.tier IN ('disciple', 'ascendant') THEN LEAST(95, (c.rea_ms + c.int_ops + c.wis_cjp) / 4)
        ELSE 0
    END as foresight_rating
FROM characters c
JOIN tiers t ON c.tier = t.name;

CREATE VIEW weapon_effectiveness AS
SELECT 
    w.*,
    -- Calculate example true damage at different tiers
    CASE 
        WHEN w.weight_class = 'light' THEN w.example_lbf * 0.5 + w.example_psi * 1.5
        WHEN w.weight_class = 'medium' THEN w.example_lbf * 1.0 + w.example_psi * 1.0
        WHEN w.weight_class = 'heavy' THEN w.example_lbf * 1.5 + w.example_psi * 0.5
        ELSE w.example_lbf * 2.0 + w.example_psi * 0.3
    END as base_effectiveness
FROM weapons w;

-- Grant permissions (adjust as needed for your application user)
-- GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO your_app_user;
-- GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO your_app_user;