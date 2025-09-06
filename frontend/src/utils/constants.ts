// Crown Eclipse Constants and Configuration
import type { TierLevel, CharacterRole } from '../types/database';

// Tier Options
export const TIER_OPTIONS: Array<{ value: TierLevel; label: string; description: string }> = [
  {
    value: 'ember',
    label: 'Ember',
    description: 'Baseline humans with minimal Verity capabilities'
  },
  {
    value: 'oathbound',
    label: 'Oathbound',
    description: 'Elite combatants with enhanced physical abilities'
  },
  {
    value: 'vowguard',
    label: 'Vowguard',
    description: 'Water-running capable with manifested Verity powers'
  },
  {
    value: 'ascendant',
    label: 'Ascendant',
    description: 'Island-to-island combat range with reality-affecting abilities'
  },
  {
    value: 'disciple',
    label: 'Disciple',
    description: 'Reality-warping entities with godlike cognitive processing'
  },
  {
    value: 'great_one',
    label: 'Great One',
    description: 'World-shaping entities with complete battlefield control'
  }
];

// Character Role Options
export const ROLE_OPTIONS: Array<{ value: CharacterRole; label: string; description: string }> = [
  {
    value: 'tank',
    label: 'Tank',
    description: 'High defense and durability, focused on protecting allies'
  },
  {
    value: 'speedster',
    label: 'Speedster',
    description: 'Maximum speed and reaction time, hit-and-run tactics'
  },
  {
    value: 'precision',
    label: 'Precision',
    description: 'High accuracy and critical strikes, surgical combat approach'
  },
  {
    value: 'hybrid',
    label: 'Hybrid',
    description: 'Balanced melee and ranged capabilities'
  },
  {
    value: 'glass_cannon',
    label: 'Glass Cannon',
    description: 'Maximum offense at the expense of defense'
  },
  {
    value: 'all_rounder',
    label: 'All-Rounder',
    description: 'Balanced stats across all categories'
  }
];

// Special Traits Options (common Crown Eclipse abilities)
export const SPECIAL_TRAITS_OPTIONS: string[] = [
  'Enhanced Reflexes',
  'Combat Instincts',
  'Weapon Mastery',
  'Tactical Awareness',
  'Berserker Rage',
  'Defensive Stance',
  'Speed Burst',
  'Power Strike',
  'Multi-hit Combo',
  'Counter Attack',
  'Dodge Roll',
  'Block Mastery',
  'Intimidation',
  'Battle Meditation',
  'Weapon Throw',
  'Disarm Technique',
  'Grappling Expert',
  'Ranged Specialist',
  'Dual Wielding',
  'Heavy Armor Training'
];

// Common Verity Names by Tier
export const VERITY_SUGGESTIONS: Record<TierLevel, string[]> = {
  ember: [
    // Ember tier typically has no Verity
  ],
  oathbound: [
    // Oathbound tier typically has no Verity
  ],
  vowguard: [
    'Tidal Step',
    'Lightning Ward',
    'Stone Skin',
    'Wind Walk',
    'Fire Shield',
    'Ice Barrier'
  ],
  ascendant: [
    'Dimensional Cut',
    'Phase Step',
    'Reality Slice',
    'Void Walk',
    'Time Skip',
    'Space Fold'
  ],
  disciple: [
    'World Forge',
    'Time Slice',
    'Reality Warp',
    'Dimension Break',
    'Causality Shift',
    'Existence Deny'
  ],
  great_one: [
    'Bloodmother\'s Will',
    'Crown Dominion',
    'Eclipse Command',
    'Sovereign Authority',
    'Absolute Domain',
    'Prime Directive'
  ]
};

// Default Intent Bonus Values
export const INTENT_BONUS_OPTIONS = [
  { value: 0.5, label: '0.5x - Defensive/Cautious' },
  { value: 0.7, label: '0.7x - Reserved' },
  { value: 1.0, label: '1.0x - Standard Combat' },
  { value: 1.2, label: '1.2x - Aggressive' },
  { value: 1.5, label: '1.5x - Berserker/All-Out' }
];

// Stat Display Formats
export const STAT_FORMATS = {
  spd_mph: (value: number) => `${value} mph`,
  str_lbf: (value: number) => `${value.toLocaleString()} lbf`,
  def_lbf: (value: number) => `${value.toLocaleString()} lbf`,
  cut_res_psi: (value: number) => `${value.toLocaleString()} PSI`,
  rea_ms: (value: number) => `${value}ms`,
  int_ops: (value: number) => `${value} OPS`,
  wis_cjp: (value: number) => `${value} CJP`,
  vrt_percent: (value: number) => `${value}%`,
  end_percent: (value: number) => `${value}%`,
  dur_kj: (value: number) => `${value} kJ`,
  mental_multiplier: (value: number) => `×${value.toFixed(3)}`
};

// Stat Descriptions for Tooltips
export const STAT_DESCRIPTIONS = {
  spd_mph: 'Movement speed in miles per hour. Affects dodge ability and action economy.',
  str_lbf: 'Physical strength in pounds-force. Determines melee damage and carrying capacity.',
  def_lbf: 'Defense threshold in pounds-force. Reduces incoming blunt force damage.',
  cut_res_psi: 'Cutting resistance in PSI. Reduces piercing and slashing damage.',
  rea_ms: 'Reaction time in milliseconds. Lower is better - affects dodge and initiative.',
  int_ops: 'Intelligence in operations per second. Cognitive processing speed.',
  wis_cjp: 'Wisdom in contextual judgment points. Tactical awareness and decision quality.',
  vrt_percent: 'Verity stability percentage. Reliability of supernatural abilities.',
  end_percent: 'Endurance percentage. Reduces all incoming damage.',
  dur_kj: 'Durability in kilojoules. Total damage capacity before incapacitation.',
  mental_multiplier: 'Cognitive combat multiplier. Calculated from INT and WIS.',
  intent_bonus: 'Combat intent modifier. Reflects fighting style and aggression level.'
};

// Form Field Labels
export const FIELD_LABELS = {
  name: 'Character Name',
  tier: 'Tier Level',
  role: 'Combat Role',
  spd_mph: 'Speed (MPH)',
  str_lbf: 'Strength (lbf)',
  def_lbf: 'Defense (lbf)',
  cut_res_psi: 'Cut Resistance (PSI)',
  rea_ms: 'Reaction Time (ms)',
  int_ops: 'Intelligence (OPS)',
  wis_cjp: 'Wisdom (CJP)',
  vrt_percent: 'Verity Stability (%)',
  end_percent: 'Endurance (%)',
  dur_kj: 'Durability (kJ)',
  weapon_psi_min: 'Min Weapon PSI',
  weapon_psi_max: 'Max Weapon PSI',
  verity_name: 'Verity Power Name',
  verity_description: 'Verity Description',
  intent_bonus: 'Intent Bonus',
  special_traits: 'Special Traits'
};

// API Configuration
export const API_CONFIG = {
  BASE_URL: import.meta.env.VITE_API_URL || 'http://localhost:3001',
  TIMEOUT: 10000, // 10 seconds
  RETRY_ATTEMPTS: 3
};

// Character Creation Defaults
export const DEFAULT_CHARACTER_VALUES = {
  role: 'all_rounder' as CharacterRole,
  intent_bonus: 1.0,
  vrt_percent: 0,
  special_traits: []
};