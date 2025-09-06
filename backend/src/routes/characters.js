const express = require('express');
const router = express.Router();
const { db } = require('../db');

// GET /api/characters - Get all characters with pagination
router.get('/', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;
    
    console.log(`📋 Fetching characters (page ${page}, limit ${limit})`);
    
    const characters = await db.getCharacters(limit, offset);
    
    res.json({
      success: true,
      data: characters,
      pagination: {
        page,
        limit,
        total: characters.length
      }
    });
  } catch (error) {
    console.error('❌ Error fetching characters:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch characters',
      message: error.message
    });
  }
});

// POST /api/characters - Create new character
router.post('/', async (req, res) => {
  try {
    const characterData = req.body;
    console.log(`🎮 Creating character: ${characterData.name} (${characterData.tier})`);
    
    // Basic validation
    const requiredFields = ['name', 'tier', 'role', 'spd_mph', 'str_lbf', 'def_lbf', 'cut_res_psi', 'rea_ms', 'int_ops', 'wis_cjp', 'vrt_percent', 'end_percent', 'dur_kj'];
    const missingFields = requiredFields.filter(field => 
      characterData[field] === undefined || characterData[field] === null
    );
    
    if (missingFields.length > 0) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields',
        missing_fields: missingFields
      });
    }
    
    // Validate tier exists
    const validTiers = ['ember', 'oathbound', 'vowguard', 'ascendant', 'disciple', 'great_one'];
    if (!validTiers.includes(characterData.tier)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid tier',
        valid_tiers: validTiers
      });
    }
    
    // Validate role exists
    const validRoles = ['tank', 'speedster', 'precision', 'hybrid', 'glass_cannon', 'all_rounder'];
    if (!validRoles.includes(characterData.role)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid role',
        valid_roles: validRoles
      });
    }
    
    // Create character
    const newCharacter = await db.createCharacter(characterData);
    
    console.log(`✅ Character created: ${newCharacter.name} (ID: ${newCharacter.id})`);
    
    res.status(201).json({
      success: true,
      data: newCharacter,
      message: 'Character created successfully'
    });
  } catch (error) {
    console.error('❌ Error creating character:', error);
    
    // Handle specific database errors
    if (error.code === '23505') { // Unique constraint violation
      return res.status(400).json({
        success: false,
        error: 'Character name already exists',
        message: 'Please choose a different name'
      });
    }
    
    if (error.code === '23514') { // Check constraint violation
      return res.status(400).json({
        success: false,
        error: 'Character data violates constraints',
        message: 'Please check your character stats are within valid ranges'
      });
    }
    
    res.status(500).json({
      success: false,
      error: 'Failed to create character',
      message: error.message
    });
  }
});

// GET /api/characters/:id - Get specific character
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    console.log(`🎮 Fetching character: ${id}`);
    
    const character = await db.getCharacterById(id);
    
    if (!character) {
      return res.status(404).json({
        success: false,
        error: 'Character not found'
      });
    }
    
    res.json({
      success: true,
      data: character
    });
  } catch (error) {
    console.error(`❌ Error fetching character ${req.params.id}:`, error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch character',
      message: error.message
    });
  }
});

// POST /api/characters/validate - Validate character against tier constraints
router.post('/validate', async (req, res) => {
  try {
    const characterData = req.body;
    console.log(`✅ Validating character: ${characterData.name} (${characterData.tier})`);
    
    // Get tier constraints
    const tiers = await db.getTiers();
    const tier = tiers.find(t => t.name === characterData.tier);
    
    if (!tier) {
      return res.status(400).json({
        success: false,
        valid: false,
        errors: ['Invalid tier specified']
      });
    }
    
    const errors = [];
    
    // Validate stats against tier constraints
    const validations = [
      { field: 'spd_mph', min: tier.min_spd_mph, max: tier.max_spd_mph, label: 'Speed' },
      { field: 'str_lbf', min: tier.min_str_lbf, max: tier.max_str_lbf, label: 'Strength' },
      { field: 'def_lbf', min: tier.min_def_lbf, max: tier.max_def_lbf, label: 'Defense' },
      { field: 'cut_res_psi', min: tier.min_cut_res_psi, max: tier.max_cut_res_psi, label: 'Cut Resistance' },
      { field: 'rea_ms', min: tier.min_rea_ms, max: tier.max_rea_ms, label: 'Reaction Time' },
      { field: 'int_ops', min: tier.min_int_ops, max: tier.max_int_ops, label: 'Intelligence' },
      { field: 'wis_cjp', min: tier.min_wis_cjp, max: tier.max_wis_cjp, label: 'Wisdom' },
      { field: 'vrt_percent', min: tier.min_vrt_percent, max: tier.max_vrt_percent, label: 'Verity' },
      { field: 'end_percent', min: tier.min_end_percent, max: tier.max_end_percent, label: 'Endurance' },
      { field: 'dur_kj', min: tier.min_dur_kj, max: tier.max_dur_kj, label: 'Durability' }
    ];
    
    validations.forEach(({ field, min, max, label }) => {
      const value = characterData[field];
      if (value !== undefined && (value < min || value > max)) {
        errors.push(`${label} must be between ${min} and ${max} for ${tier.display_name} tier`);
      }
    });
    
    // Additional validation
    if (characterData.weapon_psi_max < characterData.weapon_psi_min) {
      errors.push('Maximum weapon PSI must be greater than or equal to minimum PSI');
    }
    
    const isValid = errors.length === 0;
    
    res.json({
      success: true,
      valid: isValid,
      errors: errors,
      tier_constraints: tier
    });
  } catch (error) {
    console.error('❌ Error validating character:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to validate character',
      message: error.message
    });
  }
});

module.exports = router;