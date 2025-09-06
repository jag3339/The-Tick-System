const express = require('express');
const router = express.Router();
const { db } = require('../db');

// GET /api/tiers - Get all tiers with constraints
router.get('/', async (req, res) => {
  try {
    console.log('📋 Fetching all tiers...');
    const tiers = await db.getTiers();
    
    res.json({
      success: true,
      data: tiers,
      count: tiers.length
    });
  } catch (error) {
    console.error('❌ Error fetching tiers:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch tiers',
      message: error.message
    });
  }
});

// GET /api/tiers/:name - Get specific tier by name
router.get('/:name', async (req, res) => {
  try {
    const { name } = req.params;
    console.log(`📋 Fetching tier: ${name}`);
    
    const tiers = await db.getTiers();
    const tier = tiers.find(t => t.name === name);
    
    if (!tier) {
      return res.status(404).json({
        success: false,
        error: 'Tier not found',
        available_tiers: tiers.map(t => t.name)
      });
    }
    
    res.json({
      success: true,
      data: tier
    });
  } catch (error) {
    console.error(`❌ Error fetching tier ${req.params.name}:`, error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch tier',
      message: error.message
    });
  }
});

module.exports = router;