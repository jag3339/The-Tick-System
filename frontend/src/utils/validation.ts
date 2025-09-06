// Form validation schemas using Zod
import { z } from 'zod';

// Enum validation schemas
export const tierLevelSchema = z.enum(['ember', 'oathbound', 'vowguard', 'ascendant', 'disciple', 'great_one']);

export const characterRoleSchema = z.enum(['tank', 'speedster', 'precision', 'hybrid', 'glass_cannon', 'all_rounder']);

// Base character form schema without refine
const baseCharacterFormSchema = z.object({
  // Basic Info
  name: z.string()
    .min(1, 'Name is required')
    .max(100, 'Name must be less than 100 characters')
    .regex(/^[a-zA-Z\s'-]+$/, 'Name can only contain letters, spaces, hyphens, and apostrophes'),
  
  tier: tierLevelSchema,
  role: characterRoleSchema,

  // Physical Stats - Will be validated against tier constraints dynamically
  spd_mph: z.number()
    .min(1, 'Speed must be positive')
    .max(1000, 'Speed cannot exceed 1000 mph'),
  
  str_lbf: z.number()
    .min(1, 'Strength must be positive')
    .max(500000, 'Strength cannot exceed 500,000 lbf'),
  
  def_lbf: z.number()
    .min(1, 'Defense must be positive')
    .max(300000, 'Defense cannot exceed 300,000 lbf'),
  
  cut_res_psi: z.number()
    .min(1, 'Cut Resistance must be positive')
    .max(1000000, 'Cut Resistance cannot exceed 1,000,000 PSI'),
  
  rea_ms: z.number()
    .min(1, 'Reaction time must be positive')
    .max(1000, 'Reaction time cannot exceed 1000ms'),

  // Mental Stats
  int_ops: z.number()
    .min(1, 'Intelligence must be positive')
    .max(2000, 'Intelligence cannot exceed 2000 OPS'),
  
  wis_cjp: z.number()
    .min(1, 'Wisdom must be positive')
    .max(500, 'Wisdom cannot exceed 500 CJP'),

  // Combat Stats
  vrt_percent: z.number()
    .min(0, 'Verity cannot be negative')
    .max(100, 'Verity cannot exceed 100%'),
  
  end_percent: z.number()
    .min(0, 'Endurance cannot be negative')
    .max(100, 'Endurance cannot exceed 100%'),
  
  dur_kj: z.number()
    .min(0.1, 'Durability must be positive')
    .max(5000, 'Durability cannot exceed 5000 kJ'),

  // Weapon Integration
  weapon_psi_min: z.number()
    .min(1, 'Minimum weapon PSI must be positive')
    .max(50000000, 'Weapon PSI cannot exceed 50M'),
  
  weapon_psi_max: z.number()
    .min(1, 'Maximum weapon PSI must be positive')
    .max(50000000, 'Weapon PSI cannot exceed 50M'),

  // Optional fields
  verity_name: z.string()
    .max(100, 'Verity name must be less than 100 characters')
    .optional()
    .or(z.literal('')),
  
  verity_description: z.string()
    .max(1000, 'Verity description must be less than 1000 characters')
    .optional()
    .or(z.literal('')),
  
  intent_bonus: z.number()
    .min(0.1, 'Intent bonus must be at least 0.1')
    .max(1.5, 'Intent bonus cannot exceed 1.5')
    .optional(),

  special_traits: z.array(z.string())
    .optional()
});

// Character creation form schema with validation
export const characterFormSchema = baseCharacterFormSchema.refine(data => data.weapon_psi_max >= data.weapon_psi_min, {
  message: "Maximum weapon PSI must be greater than or equal to minimum PSI",
  path: ["weapon_psi_max"]
});

// Export the inferred type
export type CharacterFormData = z.infer<typeof characterFormSchema>;

// Helper function to validate specific stat against tier constraints
export const createTierConstrainedSchema = (tierConstraints: {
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
}) => {
  return baseCharacterFormSchema.extend({
    spd_mph: z.number()
      .min(tierConstraints.min_spd_mph, `Speed must be at least ${tierConstraints.min_spd_mph} mph for this tier`)
      .max(tierConstraints.max_spd_mph, `Speed cannot exceed ${tierConstraints.max_spd_mph} mph for this tier`),
    
    str_lbf: z.number()
      .min(tierConstraints.min_str_lbf, `Strength must be at least ${tierConstraints.min_str_lbf} lbf for this tier`)
      .max(tierConstraints.max_str_lbf, `Strength cannot exceed ${tierConstraints.max_str_lbf} lbf for this tier`),
    
    def_lbf: z.number()
      .min(tierConstraints.min_def_lbf, `Defense must be at least ${tierConstraints.min_def_lbf} lbf for this tier`)
      .max(tierConstraints.max_def_lbf, `Defense cannot exceed ${tierConstraints.max_def_lbf} lbf for this tier`),
    
    cut_res_psi: z.number()
      .min(tierConstraints.min_cut_res_psi, `Cut Resistance must be at least ${tierConstraints.min_cut_res_psi} PSI for this tier`)
      .max(tierConstraints.max_cut_res_psi, `Cut Resistance cannot exceed ${tierConstraints.max_cut_res_psi} PSI for this tier`),
    
    rea_ms: z.number()
      .min(tierConstraints.min_rea_ms, `Reaction time must be at least ${tierConstraints.min_rea_ms}ms for this tier`)
      .max(tierConstraints.max_rea_ms, `Reaction time cannot exceed ${tierConstraints.max_rea_ms}ms for this tier`),
    
    int_ops: z.number()
      .min(tierConstraints.min_int_ops, `Intelligence must be at least ${tierConstraints.min_int_ops} OPS for this tier`)
      .max(tierConstraints.max_int_ops, `Intelligence cannot exceed ${tierConstraints.max_int_ops} OPS for this tier`),
    
    wis_cjp: z.number()
      .min(tierConstraints.min_wis_cjp, `Wisdom must be at least ${tierConstraints.min_wis_cjp} CJP for this tier`)
      .max(tierConstraints.max_wis_cjp, `Wisdom cannot exceed ${tierConstraints.max_wis_cjp} CJP for this tier`),
    
    vrt_percent: z.number()
      .min(tierConstraints.min_vrt_percent, `Verity must be at least ${tierConstraints.min_vrt_percent}% for this tier`)
      .max(tierConstraints.max_vrt_percent, `Verity cannot exceed ${tierConstraints.max_vrt_percent}% for this tier`),
    
    end_percent: z.number()
      .min(tierConstraints.min_end_percent, `Endurance must be at least ${tierConstraints.min_end_percent}% for this tier`)
      .max(tierConstraints.max_end_percent, `Endurance cannot exceed ${tierConstraints.max_end_percent}% for this tier`),
    
    dur_kj: z.number()
      .min(tierConstraints.min_dur_kj, `Durability must be at least ${tierConstraints.min_dur_kj} kJ for this tier`)
      .max(tierConstraints.max_dur_kj, `Durability cannot exceed ${tierConstraints.max_dur_kj} kJ for this tier`)
  }).refine(data => data.weapon_psi_max >= data.weapon_psi_min, {
    message: "Maximum weapon PSI must be greater than or equal to minimum PSI",
    path: ["weapon_psi_max"]
  });
};

// Weapon form validation schema
export const weaponSelectionSchema = z.object({
  weapon_id: z.string().uuid('Invalid weapon ID').optional(),
  armor_id: z.string().uuid('Invalid armor ID').optional()
}).refine(data => data.weapon_id || data.armor_id, {
  message: "Must select at least one piece of equipment"
});

export type WeaponSelectionData = z.infer<typeof weaponSelectionSchema>;