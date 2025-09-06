-- Crown Eclipse Battle System Seed Data
-- Sample data based on the official Crown Eclipse stat blocks and weapon tables

-- Insert Tier Definitions
INSERT INTO tiers (name, display_name, description, min_spd_mph, max_spd_mph, min_str_lbf, max_str_lbf, min_def_lbf, max_def_lbf, min_cut_res_psi, max_cut_res_psi, min_rea_ms, max_rea_ms, min_int_ops, max_int_ops, min_wis_cjp, max_wis_cjp, min_vrt_percent, max_vrt_percent, min_end_percent, max_end_percent, min_dur_kj, max_dur_kj) VALUES
('ember', 'Ember', 'Civilian baseline; basic weapons and equipment', 10, 15, 100, 200, 80, 120, 300, 700, 200, 300, 2, 5, 1, 3, 5, 10, 3, 8, 0.2, 0.4),
('oathbound', 'Oathbound', 'Elite soldier; professional training and equipment', 25, 35, 400, 600, 300, 500, 3000, 7000, 100, 200, 8, 15, 4, 8, 15, 25, 8, 15, 0.6, 1.2),
('vowguard', 'Vowguard', 'Water-run threshold; composite armor; Verity-capable', 60, 80, 2500, 4000, 2000, 3000, 15000, 25000, 60, 100, 40, 60, 12, 20, 40, 60, 25, 35, 6.0, 12.0),
('ascendant', 'Ascendant', 'Island-to-island strikes; mono-edge Verity weapons', 180, 250, 10000, 15000, 8000, 12000, 60000, 100000, 15, 30, 150, 250, 40, 70, 70, 90, 45, 55, 40.0, 80.0),
('disciple', 'Disciple', 'Supersonic; battlefield gods; reality-cutting weapons', 500, 800, 50000, 80000, 40000, 60000, 200000, 300000, 3, 8, 800, 1200, 150, 250, 95, 100, 65, 80, 250.0, 400.0),
('great_one', 'Great One', 'Beyond mortal comprehension; world-shaping entities', 200, 400, 150000, 300000, 100000, 200000, 600000, 1000000, 5, 15, 500, 1000, 300, 600, 100, 100, 85, 95, 1500.0, 3000.0);

-- Insert Sample Weapons
INSERT INTO weapons (name, weapon_type, weight_class, damage_type, base_mass_lbs, contact_area_sq_in, force_percent, pierce_percent, str_scaling, spd_scaling, min_str_lbf, min_spd_mph, min_int_ops, min_wis_cjp, int_synergy, wis_synergy, example_psi, example_lbf, description) VALUES
-- Light Weapons
('Combat Dagger', 'dagger', 'light', 'hybrid', 2.0, 0.01, 25, 75, 0.5, 1.5, 0, 0, 0, 0, 'moderate', 'very high', 70000, 800, 'Precision stabbing weapon for speedsters and assassins'),
('Rapier', 'sword', 'light', 'hybrid', 3.0, 0.008, 20, 80, 0.6, 1.4, 0, 0, 5, 5, 'very high', 'very high', 85000, 600, 'Duelist weapon requiring finesse and timing'),
('Three-Section Staff', 'staff', 'medium', 'blunt', 4.0, NULL, 100, 0, 1.0, 1.2, 500, 15, 20, 10, 'very high', 'high', NULL, 1200, 'Technical weapon requiring high INT and WIS to use flow and leverage'),

-- Medium Weapons  
('Longsword', 'sword', 'medium', 'hybrid', 5.0, 0.012, 40, 60, 1.0, 1.0, 200, 0, 10, 8, 'high', 'high', 45000, 2000, 'Balanced weapon for all-around fighters'),
('War Pick', 'pick', 'medium', 'hybrid', 8.0, 0.005, 30, 70, 1.2, 0.8, 800, 0, 8, 15, 'moderate', 'high', 120000, 2400, 'Anti-armor specialist weapon for targeting weak points'),
('Polearm', 'spear', 'medium', 'hybrid', 7.0, 0.01, 50, 50, 1.0, 1.0, 600, 0, 12, 12, 'high', 'high', 60000, 2800, 'Versatile reach weapon for distance control'),

-- Heavy Weapons
('Spiked Club', 'club', 'heavy', 'hybrid', 15.0, 0.02, 50, 50, 1.5, 0.5, 2000, 0, 5, 8, 'moderate', 'moderate', 40000, 4500, 'Hybrid weapon combining massive blunt trauma with piercing spikes'),
('Warhammer', 'hammer', 'heavy', 'blunt', 18.0, NULL, 80, 20, 1.5, 0.4, 3000, 0, 2, 5, 'low', 'moderate', 5000, 6000, 'Pure brute force weapon for shattering defenses'),

-- Legendary/Extreme Weapons
('Skybreaker', 'staff', 'extreme', 'blunt', 3000.0, NULL, 100, 0, 1.0, 1.2, 60000, 500, 800, 150, 'very high', 'extreme', NULL, 1080000, 'Legendary three-section staff requiring Disciple-tier stats to wield effectively'),
('Cataclysm', 'club', 'extreme', 'hybrid', 12000.0, 0.05, 60, 40, 2.0, 0.3, 150000, 200, 500, 250, 'high', 'extreme', 28800000, 1440000, 'Vhorrigal''s spiked root club - weapon of mass destruction');

-- Insert Sample Firearms (from gun table)
INSERT INTO weapons (name, weapon_type, weight_class, damage_type, base_mass_lbs, contact_area_sq_in, force_percent, pierce_percent, str_scaling, spd_scaling, min_str_lbf, min_spd_mph, min_int_ops, min_wis_cjp, int_synergy, wis_synergy, example_psi, example_lbf, description) VALUES
('9mm Service Pistol', 'firearm', 'light', 'pierce', 2.5, 0.1, 10, 90, 0.2, 0.1, 0, 0, 2, 2, 'low', 'low', 7200, 720, 'Standard sidearm - pierces basic armor, lethal to Embers'),
('5.56 NATO Carbine', 'firearm', 'medium', 'pierce', 8.0, 0.09, 15, 85, 0.3, 0.1, 0, 0, 5, 5, 'moderate', 'moderate', 31444, 2830, 'Military rifle - struggles vs Vowguard armor'),
('.50 BMG Rifle', 'firearm', 'heavy', 'pierce', 30.0, 0.08, 20, 80, 0.4, 0.1, 1000, 0, 8, 10, 'high', 'high', 243125, 19450, 'Anti-materiel rifle - punches through vehicles, kills most elites'),
('Hunter Rail Rifle', 'firearm', 'extreme', 'pierce', 50.0, 0.02, 5, 95, 0.1, 0.1, 20000, 0, 50, 50, 'extreme', 'extreme', 6200000, 124000, 'Legendary weapon - would wound even Vhorrigal without active defense');

-- Insert Sample Armor
INSERT INTO armor (name, tier, armor_type, def_lbf, cut_res_psi, coverage_areas, weight_lbs, special_resistances, penalties, description) VALUES
('Leather Jacket', 'ember', 'light', 120, 500, ARRAY['torso'], 3.0, ARRAY[]::VARCHAR[], 'None', 'Basic civilian protection'),
('Kevlar Vest', 'oathbound', 'ballistic', 450, 5000, ARRAY['torso'], 8.0, ARRAY['ballistic'], 'Minimal movement penalty', 'Standard law enforcement armor'),
('Combat Plate', 'oathbound', 'heavy', 600, 4500, ARRAY['torso', 'arms'], 25.0, ARRAY['ballistic', 'melee'], '-10% SPD', 'Military-grade protection'),
('Vowguard Composite', 'vowguard', 'advanced', 2500, 20000, ARRAY['torso', 'head', 'arms', 'legs'], 15.0, ARRAY['energy', 'ballistic', 'melee'], 'None - integrated servo assist', 'High-tech armor with servo enhancement'),
('Ascendant Plating', 'ascendant', 'powered', 10000, 80000, ARRAY['full_body'], 12.0, ARRAY['energy', 'elemental', 'verity'], 'None - powered assistance', 'Mono-molecular armor plating'),
('Disciple Shielding', 'disciple', 'energy', 50000, 250000, ARRAY['adaptive'], 5.0, ARRAY['reality_warping', 'temporal'], 'None - reality anchor', 'Adaptive energy field armor'),
('Bloodmother''s Bark', 'great_one', 'organic', 150000, 800000, ARRAY['full_body'], 0.1, ARRAY['regenerative', 'root_domain'], 'None - living armor', 'Vhorrigal''s living root armor that regenerates damage');

-- Insert Sample Characters (based on stat blocks from Obsidian vault)
INSERT INTO characters (name, tier, role, spd_mph, str_lbf, def_lbf, cut_res_psi, rea_ms, int_ops, wis_cjp, vrt_percent, end_percent, dur_kj, weapon_psi_min, weapon_psi_max, verity_name, verity_description, special_traits) VALUES
-- Ember Tier
('Rookie Soldier', 'ember', 'all_rounder', 12, 150, 100, 500, 250, 3, 2, 8, 5, 0.3, 100, 1000, NULL, NULL, ARRAY['Standard military training', 'Relies on firearms', 'Poor melee technique']),
('Street Fighter', 'ember', 'hybrid', 15, 180, 120, 400, 230, 4, 3, 10, 6, 0.35, 500, 800, NULL, NULL, ARRAY['Urban combat experience', 'Improvised weapons']),

-- Oathbound Tier  
('Elite Operative', 'oathbound', 'precision', 28, 500, 400, 5000, 150, 10, 5, 20, 10, 0.8, 500, 5000, NULL, NULL, ARRAY['Mastered battlefield tactics', 'Effective at range and melee']),
('Special Forces', 'oathbound', 'all_rounder', 30, 550, 450, 4800, 140, 12, 7, 22, 12, 0.9, 1000, 4000, NULL, NULL, ARRAY['Advanced training', 'Multi-environment specialist']),

-- Vowguard Tier
('Water Runner', 'vowguard', 'speedster', 67, 3000, 2500, 20000, 80, 50, 15, 55, 30, 8.0, 5000, 50000, 'Tidal Step', 'Can run across water surfaces and manipulate small water currents', ARRAY['Water surface traversal', 'Composite armor integration', 'Verity-enhanced mobility']),
('Storm Guard', 'vowguard', 'tank', 65, 3200, 2800, 22000, 85, 45, 18, 50, 32, 9.0, 10000, 45000, 'Lightning Ward', 'Generates protective electrical fields that can deflect projectiles', ARRAY['Electrical resistance', 'Enhanced durability', 'Crowd control abilities']),

-- Ascendant Tier
('Island Striker', 'ascendant', 'precision', 200, 12000, 10000, 80000, 20, 200, 50, 85, 50, 60.0, 50000, 250000, 'Dimensional Cut', 'Can slice through space itself, bypassing physical barriers', ARRAY['Multi-zone engagement', 'Reality-cutting weapons', 'Spatial manipulation']),
('Void Walker', 'ascendant', 'speedster', 220, 10000, 8000, 75000, 18, 180, 55, 90, 48, 55.0, 80000, 200000, 'Phase Step', 'Brief incorporeality allowing passage through solid matter', ARRAY['Phasing abilities', 'Extreme mobility', 'Ambush tactics']),

-- Disciple Tier
('Reality Shaper', 'disciple', 'hybrid', 600, 60000, 50000, 250000, 4, 1000, 200, 98, 72, 300.0, 250000, 1000000, 'World Forge', 'Can temporarily rewrite local physics and battlefield conditions', ARRAY['Battlefield control', 'Physics manipulation', 'Near-precognitive combat']),
('Temporal Blade', 'disciple', 'speedster', 650, 55000, 45000, 230000, 3, 900, 180, 99, 68, 280.0, 300000, 900000, 'Time Slice', 'Attacks that exist in multiple temporal states simultaneously', ARRAY['Temporal manipulation', 'Unavoidable strikes', 'Causality weapons']),

-- Great One Tier (Vhorrigal)
('Vhorrigal', 'great_one', 'tank', 200, 200000, 150000, 800000, 10, 800, 500, 100, 90, 2000.0, 900000, 900000, 'Bloodmother''s Will', 'Complete dominion over the root network, foresight through Resonance Lines, battlefield inevitability', ARRAY['Resonance Foresight', 'Root Domain Control', 'Punishment Arc', 'Bloom Regeneration', 'Battlefield Inevitability']);

-- Insert Character Equipment Relationships
INSERT INTO character_equipment (character_id, weapon_id, armor_id) VALUES
-- Ember characters with basic equipment
((SELECT id FROM characters WHERE name = 'Rookie Soldier'), (SELECT id FROM weapons WHERE name = '9mm Service Pistol'), (SELECT id FROM armor WHERE name = 'Kevlar Vest')),
((SELECT id FROM characters WHERE name = 'Street Fighter'), (SELECT id FROM weapons WHERE name = 'Combat Dagger'), (SELECT id FROM armor WHERE name = 'Leather Jacket')),

-- Oathbound characters
((SELECT id FROM characters WHERE name = 'Elite Operative'), (SELECT id FROM weapons WHERE name = '5.56 NATO Carbine'), (SELECT id FROM armor WHERE name = 'Combat Plate')),
((SELECT id FROM characters WHERE name = 'Special Forces'), (SELECT id FROM weapons WHERE name = 'War Pick'), (SELECT id FROM armor WHERE name = 'Combat Plate')),

-- Vowguard characters  
((SELECT id FROM characters WHERE name = 'Water Runner'), (SELECT id FROM weapons WHERE name = 'Rapier'), (SELECT id FROM armor WHERE name = 'Vowguard Composite')),
((SELECT id FROM characters WHERE name = 'Storm Guard'), (SELECT id FROM weapons WHERE name = 'Spiked Club'), (SELECT id FROM armor WHERE name = 'Vowguard Composite')),

-- Ascendant characters
((SELECT id FROM characters WHERE name = 'Island Striker'), (SELECT id FROM weapons WHERE name = 'Longsword'), (SELECT id FROM armor WHERE name = 'Ascendant Plating')),
((SELECT id FROM characters WHERE name = 'Void Walker'), (SELECT id FROM weapons WHERE name = 'Three-Section Staff'), (SELECT id FROM armor WHERE name = 'Ascendant Plating')),

-- Disciple characters  
((SELECT id FROM characters WHERE name = 'Reality Shaper'), (SELECT id FROM weapons WHERE name = 'Skybreaker'), (SELECT id FROM armor WHERE name = 'Disciple Shielding')),
((SELECT id FROM characters WHERE name = 'Temporal Blade'), (SELECT id FROM weapons WHERE name = 'Polearm'), (SELECT id FROM armor WHERE name = 'Disciple Shielding')),

-- Vhorrigal with his legendary equipment
((SELECT id FROM characters WHERE name = 'Vhorrigal'), (SELECT id FROM weapons WHERE name = 'Cataclysm'), (SELECT id FROM armor WHERE name = 'Bloodmother''s Bark'));

-- Insert some sample combat log entries for demonstration
INSERT INTO combat_logs (attacker_id, defender_id, attack_str_lbf, attack_psi, attack_type, def_blocked, cut_res_blocked, dodge_attempted, dodge_successful, raw_damage, end_mitigated_damage, final_damage, battle_description) VALUES
-- Elite vs Rookie engagement
((SELECT id FROM characters WHERE name = 'Elite Operative'), 
 (SELECT id FROM characters WHERE name = 'Rookie Soldier'), 
 2500, 25000, 'pierce', false, false, true, false, 8500, 765, 7735,
 'Elite operative''s rifle shot penetrates rookie''s kevlar vest. Critical hit to center mass.'),

-- Vowguard vs Oathbound engagement  
((SELECT id FROM characters WHERE name = 'Water Runner'),
 (SELECT id FROM characters WHERE name = 'Elite Operative'),
 6000, 85000, 'hybrid', true, false, true, false, 15000, 1500, 13500,
 'Water Runner''s rapier thrust bypasses combat plate armor. Precise strike through visor gap.'),

-- Ascendant vs Vowguard engagement
((SELECT id FROM characters WHERE name = 'Island Striker'),
 (SELECT id FROM characters WHERE name = 'Storm Guard'),  
 24000, 45000, 'hybrid', true, false, false, false, 45000, 13500, 31500,
 'Reality-cutting longsword phases through electrical ward. Dimensional slice removes left arm.'),

-- Failed attack - Disciple speed advantage
((SELECT id FROM characters WHERE name = 'Water Runner'),
 (SELECT id FROM characters WHERE name = 'Reality Shaper'),
 6000, 85000, 'hybrid', false, false, true, true, 0, 0, 0,
 'Vowguard''s strike passes harmlessly through empty air as Disciple had already moved three positions ahead.');

-- Add some utility functions as stored procedures
CREATE OR REPLACE FUNCTION calculate_true_damage(
    attacker_str INTEGER,
    attacker_weapon_psi INTEGER, 
    weapon_force_percent INTEGER,
    weapon_pierce_percent INTEGER,
    attacker_mental_multiplier DECIMAL
) RETURNS INTEGER AS $$
BEGIN
    RETURN CAST(
        ((attacker_str * weapon_force_percent / 100.0) + 
         (attacker_weapon_psi * weapon_pierce_percent / 100.0)) * 
        attacker_mental_multiplier AS INTEGER
    );
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION can_wield_weapon(
    character_str INTEGER,
    character_spd INTEGER, 
    character_int INTEGER,
    character_wis INTEGER,
    weapon_min_str INTEGER,
    weapon_min_spd INTEGER,
    weapon_min_int INTEGER,
    weapon_min_wis INTEGER
) RETURNS BOOLEAN AS $$
BEGIN
    RETURN (
        character_str >= weapon_min_str AND
        character_spd >= weapon_min_spd AND  
        character_int >= weapon_min_int AND
        character_wis >= weapon_min_wis
    );
END;
$$ LANGUAGE plpgsql;