# Crown Eclipse Database Tables

> **Game Design Theory:** [[Tick System Stats]] | [[Sample Stat Blocks]] | [[Guns]] | [[Hybrid stats]]  
> **Live Data:** [[Sample Data Tables]] | [[What Claude Did]]

## Table Overview

The database contains **8 relations** implementing the complete Crown Eclipse Battle System:

### Core Tables
- **`characters`** - Main character data with all Crown Eclipse stats
- **`weapons`** - Weapon definitions with Force/Pierce mechanics  
- **`armor`** - Armor with DEF/CUT_RES ratings
- **`tiers`** - Tier progression definitions (Ember → Great One)
- **`character_equipment`** - Junction table linking characters to equipment
- **`combat_logs`** - Battle history and resolution tracking

### Views
- **`character_full_stats`** - Enhanced character view with calculated fields
- **`weapon_effectiveness`** - Weapon analysis with effectiveness ratings

---

## Characters Table

**Primary entity containing all Crown Eclipse character stats**

| Column | Type | Description | Constraints |
|--------|------|-------------|-------------|
| `id` | UUID | Primary key | Auto-generated |
| `name` | VARCHAR(100) | Character name | Required |
| `tier` | ENUM | Crown Eclipse tier | Ember→Great One |
| `role` | ENUM | Combat archetype | Tank, Speedster, etc. |

### Physical Stats
| Column | Type | Description | Notes |
|--------|------|-------------|-------|
| `spd_mph` | INTEGER | Speed in mph | > 0 required |
| `spd_ft_per_6s` | INTEGER | **Generated** ft per 6 seconds | Auto-calculated |
| `str_lbf` | INTEGER | Strength in pounds-force | > 0 required |
| `str_kn` | DECIMAL | **Generated** strength in kN | Auto-converted |
| `def_lbf` | INTEGER | Defense threshold | > 0 required |
| `def_kn` | DECIMAL | **Generated** defense in kN | Auto-converted |
| `cut_res_psi` | INTEGER | Cutting resistance (PSI) | > 0 required |
| `rea_ms` | INTEGER | Reaction time (milliseconds) | > 0 required |

### Mental Stats  
| Column | Type | Description | Notes |
|--------|------|-------------|-------|
| `int_ops` | INTEGER | Intelligence (Operations/Second) | > 0 required |
| `wis_cjp` | INTEGER | Wisdom (Contextual Judgment Points) | > 0 required |
| `mental_multiplier` | DECIMAL | **Generated** combat multiplier | 1 + (OPS/100) + (CJP/1000) |

### Combat Stats
| Column | Type | Description | Constraints |
|--------|------|-------------|-------------|
| `vrt_percent` | INTEGER | Verity stability % | 0-100 |
| `end_percent` | INTEGER | Endurance (damage reduction %) | 0-100 |
| `dur_kj` | DECIMAL | Durability (energy in kilojoules) | > 0 required |
| `weapon_psi_min/max` | INTEGER | Weapon PSI range | Min ≤ Max |
| `intent_bonus` | DECIMAL | Combat intent modifier | 0.1-1.5 |

### Metadata
| Column | Type | Description |
|--------|------|-------------|
| `verity_name` | VARCHAR(100) | Verity power name |
| `verity_description` | TEXT | Verity ability description |
| `special_traits` | TEXT[] | Array of special abilities |
| `created_at/updated_at` | TIMESTAMP | Record timestamps |

**Indexes:** tier, role, spd_mph, str_lbf for performance  
**Triggers:** Auto-update timestamps on changes

---

## Weapons Table

**Complete weapon system with Crown Eclipse damage mechanics**

| Column | Type | Description | Notes |
|--------|------|-------------|-------|
| `id` | UUID | Primary key | Auto-generated |
| `name` | VARCHAR(100) | Weapon name | Required |
| `weapon_type` | VARCHAR(50) | Type (sword, firearm, etc.) | |
| `weight_class` | ENUM | Light/Medium/Heavy/Extreme | Affects scaling |
| `damage_type` | ENUM | Blunt/Pierce/Hybrid | Combat resolution |

### Physical Properties
| Column | Type | Description | Constraints |
|--------|------|-------------|-------------|
| `base_mass_lbs` | DECIMAL | Weight in pounds | > 0 required |
| `contact_area_sq_in` | DECIMAL | Contact area for PSI calc | NULL for blunt-only |

### Damage Profile
| Column | Type | Description | Constraints |
|--------|------|-------------|-------------|
| `force_percent` | INTEGER | Blunt damage % | 0-100 |
| `pierce_percent` | INTEGER | Piercing damage % | 0-100 |
| | | **Force% + Pierce% = 100** | Enforced by constraint |

### Scaling & Requirements
| Column | Type | Description | Default |
|--------|------|-------------|---------|
| `str_scaling` | DECIMAL | STR multiplier | 1.0 |
| `spd_scaling` | DECIMAL | SPD multiplier | 1.0 |
| `min_str_lbf` | INTEGER | Minimum STR to wield | 0 |
| `min_spd_mph` | INTEGER | Minimum SPD to wield | 0 |
| `min_int_ops` | INTEGER | Minimum INT to use effectively | 0 |
| `min_wis_cjp` | INTEGER | Minimum WIS to master | 0 |

### Synergy & Examples
| Column | Type | Description |
|--------|------|-------------|
| `int_synergy` | VARCHAR(20) | INT effectiveness rating |
| `wis_synergy` | VARCHAR(20) | WIS effectiveness rating |
| `example_psi` | INTEGER | Sample PSI at standard stats |
| `example_lbf` | INTEGER | Sample force at standard stats |

---

## Armor Table

**Defensive equipment with Crown Eclipse protection mechanics**

| Column | Type | Description | Constraints |
|--------|------|-------------|-------------|
| `id` | UUID | Primary key | Auto-generated |
| `name` | VARCHAR(100) | Armor name | Required |
| `tier` | ENUM | Crown Eclipse tier | Links to tiers table |
| `armor_type` | VARCHAR(50) | Type (light, ballistic, etc.) | |

### Defense Stats
| Column | Type | Description | Constraints |
|--------|------|-------------|-------------|
| `def_lbf` | INTEGER | Force threshold | > 0 required |
| `cut_res_psi` | INTEGER | Cutting resistance | > 0 required |

### Physical Properties  
| Column | Type | Description | Constraints |
|--------|------|-------------|-------------|
| `coverage_areas` | VARCHAR[] | Body parts protected | Array |
| `weight_lbs` | DECIMAL | Armor weight | > 0 required |
| `special_resistances` | VARCHAR[] | Special damage types | Array |
| `penalties` | TEXT | Movement/other penalties | |

---

## Tiers Table

**Crown Eclipse progression system definition**

| Column | Type | Description |
|--------|------|-------------|
| `name` | ENUM | Tier identifier (ember, oathbound, etc.) |
| `display_name` | VARCHAR(50) | Human-readable name |
| `description` | TEXT | Tier description |

### Stat Ranges (Min/Max for each tier)
- `spd_mph` - Speed range in mph
- `str_lbf` - Strength range in pounds-force  
- `def_lbf` - Defense range
- `cut_res_psi` - Cutting resistance range
- `rea_ms` - Reaction time range
- `int_ops` - Intelligence range
- `wis_cjp` - Wisdom range
- `vrt_percent` - Verity stability range
- `end_percent` - Endurance range  
- `dur_kj` - Durability range

**Example Ranges:**
- **Ember:** 10-15 mph, 100-200 lbf, 0.2-0.4 kJ
- **Disciple:** 500-800 mph, 50K-80K lbf, 250-400 kJ
- **Great One:** 200-400 mph, 150K-300K lbf, 1500-3000 kJ

---

## Character Equipment Table

**Junction table linking characters to their equipment**

| Column | Type | Description | Constraints |
|--------|------|-------------|-------------|
| `character_id` | UUID | Character reference | FK to characters |
| `weapon_id` | UUID | Weapon reference | FK to weapons (nullable) |
| `armor_id` | UUID | Armor reference | FK to armor (nullable) |
| `is_active` | BOOLEAN | Currently equipped | Default true |
| `equipped_at` | TIMESTAMP | When equipped | Auto-set |

**Business Rule:** Must have at least one piece of equipment (weapon OR armor)

---

## Combat Logs Table  

**Battle resolution tracking and history**

### Participants
| Column | Type | Description |
|--------|------|-------------|
| `attacker_id` | UUID | Attacking character |
| `defender_id` | UUID | Defending character |

### Attack Details
| Column | Type | Description |
|--------|------|-------------|
| `attack_str_lbf` | INTEGER | Attack force |
| `attack_psi` | INTEGER | Attack pressure |
| `attack_type` | ENUM | Blunt/Pierce/Hybrid |

### Resolution Results
| Column | Type | Description |
|--------|------|-------------|
| `def_blocked` | BOOLEAN | DEF threshold blocked attack |
| `cut_res_blocked` | BOOLEAN | CUT_RES stopped penetration |  
| `dodge_attempted` | BOOLEAN | Dodge was attempted |
| `dodge_successful` | BOOLEAN | Dodge succeeded |

### Damage Calculation
| Column | Type | Description |
|--------|------|-------------|
| `raw_damage` | INTEGER | Pre-mitigation damage |
| `end_mitigated_damage` | INTEGER | After END reduction |
| `final_damage` | INTEGER | Applied to DUR |

---

## Views

### Character Full Stats
Enhanced character data with calculated fields:
- All base character stats
- Tier display name and description  
- **Dodge Score:** `(10000/rea_ms + spd_mph)`
- **Foresight Rating:** Tier-based calculation for precognitive abilities

### Weapon Effectiveness  
Weapon analysis with effectiveness ratings:
- All weapon base stats
- **Base Effectiveness:** Weight-class adjusted damage potential
- Comparative effectiveness across weapon types

---

## Sample Data Highlights

### Characters (11 total across all tiers)
- **Ember:** Rookie Soldier (150 lbf, 12 mph)
- **Vowguard:** Water Runner (3,000 lbf, 67 mph, Tidal Step Verity)
- **Great One:** Vhorrigal (200,000 lbf, 200 mph, Bloodmother's Will)

### Legendary Weapons
- **Skybreaker:** 3,000 lb three-section staff (Disciple-tier requirement)
- **Cataclysm:** 12,000 lb spiked club (Vhorrigal's weapon, 28.8M PSI)
- **Hunter Rail Rifle:** 6.2M PSI penetration (anti-Sovereign weapon)

### Utility Functions
- `calculate_true_damage()` - Combat damage calculation
- `can_wield_weapon()` - Weapon requirement validation