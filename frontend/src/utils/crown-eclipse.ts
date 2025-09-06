// Crown Eclipse Battle System Calculations
// Matches database stored procedures and game mechanics

import type { Character, Weapon, TierLevel, Tier } from '../types/database';

// Unit Conversions
export const conversions = {
  lbfToKn: (lbf: number): number => lbf * 0.004448,
  knToLbf: (kn: number): number => kn / 0.004448,
  mphToFtPer6s: (mph: number): number => (mph * 88) / 10,
  ftPer6sToMph: (ftPer6s: number): number => (ftPer6s * 10) / 88,
};

// Mental Multiplier Calculation (matches database formula)
export const calculateMentalMultiplier = (intOps: number, wisCjp: number): number => {
  return 1.0 + (intOps / 100.0) + (wisCjp / 1000.0);
};

// Dodge Score Calculation
export const calculateDodgeScore = (reactionMs: number, speedMph: number): number => {
  return (10000 / reactionMs) + speedMph;
};

// True Damage Calculation (matches database stored procedure)
export const calculateTrueDamage = (
  attackerStr: number,
  weaponPsi: number,
  forcePercent: number,
  piercePercent: number,
  mentalMultiplier: number
): number => {
  const forceComponent = (attackerStr * (forcePercent / 100.0)) * mentalMultiplier;
  const pierceComponent = (weaponPsi * (piercePercent / 100.0)) * mentalMultiplier;
  
  return Math.round(forceComponent + pierceComponent);
};

// Weapon PSI Calculation
export const calculateWeaponPsi = (
  _baseMass: number, // Reserved for future mass-based calculations
  contactArea: number | null,
  attackerStr: number,
  strScaling: number = 1.0,
  speedMph?: number,
  spdScaling: number = 1.0
): number => {
  if (!contactArea) return 0; // Blunt weapons don't have PSI
  
  let effectiveForce = attackerStr * strScaling;
  
  // Add speed component if applicable (for projectile weapons)
  if (speedMph && spdScaling > 0) {
    effectiveForce += (speedMph * spdScaling);
  }
  
  return Math.round(effectiveForce / contactArea);
};

// Check if character can wield weapon
export const canWieldWeapon = (
  character: Pick<Character, 'str_lbf' | 'spd_mph' | 'int_ops' | 'wis_cjp'>,
  weapon: Pick<Weapon, 'min_str_lbf' | 'min_spd_mph' | 'min_int_ops' | 'min_wis_cjp'>
): { canWield: boolean; reason?: string } => {
  const requirements = [
    {
      check: character.str_lbf >= weapon.min_str_lbf,
      reason: `Requires ${weapon.min_str_lbf} STR (have ${character.str_lbf})`
    },
    {
      check: character.spd_mph >= weapon.min_spd_mph,
      reason: `Requires ${weapon.min_spd_mph} SPD (have ${character.spd_mph})`
    },
    {
      check: character.int_ops >= weapon.min_int_ops,
      reason: `Requires ${weapon.min_int_ops} INT (have ${character.int_ops})`
    },
    {
      check: character.wis_cjp >= weapon.min_wis_cjp,
      reason: `Requires ${weapon.min_wis_cjp} WIS (have ${character.wis_cjp})`
    }
  ];

  const failedRequirement = requirements.find(req => !req.check);
  
  return {
    canWield: !failedRequirement,
    reason: failedRequirement?.reason
  };
};

// Validate character stats against tier constraints
export const validateCharacterStats = (
  character: Partial<Character>,
  tier: Tier
): { valid: boolean; errors: string[] } => {
  const errors: string[] = [];

  const validations = [
    {
      value: character.spd_mph,
      min: tier.min_spd_mph,
      max: tier.max_spd_mph,
      field: 'Speed (MPH)'
    },
    {
      value: character.str_lbf,
      min: tier.min_str_lbf,
      max: tier.max_str_lbf,
      field: 'Strength (lbf)'
    },
    {
      value: character.def_lbf,
      min: tier.min_def_lbf,
      max: tier.max_def_lbf,
      field: 'Defense (lbf)'
    },
    {
      value: character.cut_res_psi,
      min: tier.min_cut_res_psi,
      max: tier.max_cut_res_psi,
      field: 'Cut Resistance (PSI)'
    },
    {
      value: character.rea_ms,
      min: tier.min_rea_ms,
      max: tier.max_rea_ms,
      field: 'Reaction (ms)'
    },
    {
      value: character.int_ops,
      min: tier.min_int_ops,
      max: tier.max_int_ops,
      field: 'Intelligence (OPS)'
    },
    {
      value: character.wis_cjp,
      min: tier.min_wis_cjp,
      max: tier.max_wis_cjp,
      field: 'Wisdom (CJP)'
    },
    {
      value: character.vrt_percent,
      min: tier.min_vrt_percent,
      max: tier.max_vrt_percent,
      field: 'Verity (%)'
    },
    {
      value: character.end_percent,
      min: tier.min_end_percent,
      max: tier.max_end_percent,
      field: 'Endurance (%)'
    },
    {
      value: character.dur_kj,
      min: tier.min_dur_kj,
      max: tier.max_dur_kj,
      field: 'Durability (kJ)'
    }
  ];

  validations.forEach(({ value, min, max, field }) => {
    if (value !== undefined) {
      if (value < min || value > max) {
        errors.push(`${field} must be between ${min} and ${max} for ${tier.display_name} tier`);
      }
    }
  });

  return {
    valid: errors.length === 0,
    errors
  };
};

// Tier Display Helpers
export const tierColors: Record<TierLevel, string> = {
  ember: 'tier-ember',
  oathbound: 'tier-oathbound',
  vowguard: 'tier-vowguard',
  ascendant: 'tier-ascendant',
  disciple: 'tier-disciple',
  great_one: 'tier-great_one'
};

export const tierNames: Record<TierLevel, string> = {
  ember: 'Ember',
  oathbound: 'Oathbound',
  vowguard: 'Vowguard',
  ascendant: 'Ascendant',
  disciple: 'Disciple',
  great_one: 'Great One'
};

// Character Template Generation
export const generateCharacterTemplate = (tier: Tier): Partial<Character> => {
  // Generate mid-range stats for the tier
  return {
    tier: tier.name,
    spd_mph: Math.floor((tier.min_spd_mph + tier.max_spd_mph) / 2),
    str_lbf: Math.floor((tier.min_str_lbf + tier.max_str_lbf) / 2),
    def_lbf: Math.floor((tier.min_def_lbf + tier.max_def_lbf) / 2),
    cut_res_psi: Math.floor((tier.min_cut_res_psi + tier.max_cut_res_psi) / 2),
    rea_ms: Math.floor((tier.min_rea_ms + tier.max_rea_ms) / 2),
    int_ops: Math.floor((tier.min_int_ops + tier.max_int_ops) / 2),
    wis_cjp: Math.floor((tier.min_wis_cjp + tier.max_wis_cjp) / 2),
    vrt_percent: Math.floor((tier.min_vrt_percent + tier.max_vrt_percent) / 2),
    end_percent: Math.floor((tier.min_end_percent + tier.max_end_percent) / 2),
    dur_kj: (tier.min_dur_kj + tier.max_dur_kj) / 2,
    intent_bonus: 1.0
  };
};

// Combat Effectiveness Rating
export const calculateCombatEffectiveness = (character: Character): number => {
  const physicalScore = (character.str_lbf / 1000) + (character.spd_mph / 10) + (character.def_lbf / 1000);
  const mentalScore = character.mental_multiplier * 10;
  const durabilityScore = character.dur_kj / 10;
  
  return Math.round((physicalScore + mentalScore + durabilityScore) * character.intent_bonus);
};