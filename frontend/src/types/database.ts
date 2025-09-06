// Crown Eclipse Database Types
// Generated from PostgreSQL schema

// Enum Types
export type TierLevel = 'ember' | 'oathbound' | 'vowguard' | 'ascendant' | 'disciple' | 'great_one';

export type CharacterRole = 'tank' | 'speedster' | 'precision' | 'hybrid' | 'glass_cannon' | 'all_rounder';

export type WeaponClass = 'light' | 'medium' | 'heavy' | 'extreme';

export type DamageType = 'blunt' | 'pierce' | 'hybrid';

// Base Entity Interface
interface BaseEntity {
  id: string;
  created_at: string;
  updated_at: string;
}

// Tiers Table
export interface Tier extends BaseEntity {
  name: TierLevel;
  display_name: string;
  description?: string;
  min_spd_mph: number;
  max_spd_mph: number;
  min_str_lbf: number;
  max_str_lbf: number;
  min_def_lbf: number;
  max_def_lbf: number;
  min_cut_res_psi: number;
  max_cut_res_psi: number;
  min_rea_ms: number;
  max_rea_ms: number;
  min_int_ops: number;
  max_int_ops: number;
  min_wis_cjp: number;
  max_wis_cjp: number;
  min_vrt_percent: number;
  max_vrt_percent: number;
  min_end_percent: number;
  max_end_percent: number;
  min_dur_kj: number;
  max_dur_kj: number;
}

// Characters Table
export interface Character extends BaseEntity {
  name: string;
  tier: TierLevel;
  role: CharacterRole;
  
  // Physical Stats
  spd_mph: number;
  spd_ft_per_6s: number; // Generated field
  str_lbf: number;
  str_kn: number; // Generated field
  def_lbf: number;
  def_kn: number; // Generated field
  cut_res_psi: number;
  rea_ms: number;
  
  // Mental Stats
  int_ops: number;
  wis_cjp: number;
  
  // Combat Stats
  vrt_percent: number;
  end_percent: number;
  dur_kj: number;
  
  // Weapon Integration
  weapon_psi_min: number;
  weapon_psi_max: number;
  
  // Verity Information
  verity_name?: string;
  verity_description?: string;
  
  // Calculated Stats
  mental_multiplier: number; // Generated field
  intent_bonus: number;
  
  // Special Traits
  special_traits?: string[];
}

// Weapons Table
export interface Weapon extends BaseEntity {
  name: string;
  weapon_type: string;
  weight_class: WeaponClass;
  damage_type: DamageType;
  
  // Physical Properties
  base_mass_lbs: number;
  contact_area_sq_in?: number;
  
  // Damage Profile
  force_percent: number;
  pierce_percent: number;
  
  // Scaling Factors
  str_scaling: number;
  spd_scaling: number;
  
  // Requirements
  min_str_lbf: number;
  min_spd_mph: number;
  min_int_ops: number;
  min_wis_cjp: number;
  
  // Synergy Notes
  int_synergy: string;
  wis_synergy: string;
  
  // Example Stats
  example_psi?: number;
  example_lbf?: number;
  
  description?: string;
}

// Armor Table
export interface Armor extends BaseEntity {
  name: string;
  tier: TierLevel;
  armor_type: string;
  
  // Defense Stats
  def_lbf: number;
  cut_res_psi: number;
  
  // Coverage and Properties
  coverage_areas: string[];
  weight_lbs: number;
  
  // Special Properties
  special_resistances?: string[];
  penalties?: string;
  
  description?: string;
}

// Character Equipment Junction
export interface CharacterEquipment extends BaseEntity {
  character_id: string;
  weapon_id?: string;
  armor_id?: string;
  is_active: boolean;
  equipped_at: string;
}

// Combat Logs
export interface CombatLog extends BaseEntity {
  attacker_id: string;
  defender_id: string;
  
  // Attack Details
  attack_str_lbf: number;
  attack_psi: number;
  attack_type: DamageType;
  
  // Defense Resolution
  def_blocked: boolean;
  cut_res_blocked: boolean;
  dodge_attempted: boolean;
  dodge_successful: boolean;
  
  // Damage Resolution
  raw_damage: number;
  end_mitigated_damage: number;
  final_damage: number;
  
  // Context
  battle_description?: string;
}

// Character Creation Form Types
export interface CreateCharacterRequest {
  name: string;
  tier: TierLevel;
  role: CharacterRole;
  spd_mph: number;
  str_lbf: number;
  def_lbf: number;
  cut_res_psi: number;
  rea_ms: number;
  int_ops: number;
  wis_cjp: number;
  vrt_percent: number;
  end_percent: number;
  dur_kj: number;
  weapon_psi_min: number;
  weapon_psi_max: number;
  verity_name?: string;
  verity_description?: string;
  intent_bonus?: number;
  special_traits?: string[];
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
}

// Utility Types
export type StatRanges = {
  [K in keyof Pick<Tier, 
    'min_spd_mph' | 'max_spd_mph' | 
    'min_str_lbf' | 'max_str_lbf' |
    'min_def_lbf' | 'max_def_lbf' |
    'min_cut_res_psi' | 'max_cut_res_psi' |
    'min_rea_ms' | 'max_rea_ms' |
    'min_int_ops' | 'max_int_ops' |
    'min_wis_cjp' | 'max_wis_cjp' |
    'min_vrt_percent' | 'max_vrt_percent' |
    'min_end_percent' | 'max_end_percent' |
    'min_dur_kj' | 'max_dur_kj'
  >]: Tier[K];
};

export interface TierConstraints {
  tier: TierLevel;
  ranges: StatRanges;
  display_name: string;
  description?: string;
}