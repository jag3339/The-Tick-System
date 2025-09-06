const { Pool } = require('pg');
require('dotenv').config();

// Create PostgreSQL connection pool
const pool = new Pool({
  user: process.env.POSTGRES_USER || 'user',
  host: process.env.POSTGRES_HOST || 'localhost',
  database: process.env.POSTGRES_DB || 'characters',
  password: process.env.POSTGRES_PASSWORD || 'your_secure_password_here',
  port: process.env.POSTGRES_PORT || 5432,
});

// Test database connection
pool.on('connect', () => {
  console.log('✅ Connected to PostgreSQL database');
});

pool.on('error', (err) => {
  console.error('❌ PostgreSQL connection error:', err);
  process.exit(-1);
});

// Helper function to execute queries
const query = async (text, params) => {
  const start = Date.now();
  try {
    const res = await pool.query(text, params);
    const duration = Date.now() - start;
    console.log(`📊 Query executed in ${duration}ms: ${text.split(' ').slice(0, 3).join(' ')}...`);
    return res;
  } catch (error) {
    console.error('❌ Query error:', error);
    throw error;
  }
};

// Database functions for the Crown Eclipse system
const db = {
  // Get all tiers with constraints
  async getTiers() {
    const result = await query(`
      SELECT 
        name, 
        display_name, 
        description,
        min_spd_mph, max_spd_mph,
        min_str_lbf, max_str_lbf,
        min_def_lbf, max_def_lbf,
        min_cut_res_psi, max_cut_res_psi,
        min_rea_ms, max_rea_ms,
        min_int_ops, max_int_ops,
        min_wis_cjp, max_wis_cjp,
        min_vrt_percent, max_vrt_percent,
        min_end_percent, max_end_percent,
        min_dur_kj, max_dur_kj
      FROM tiers 
      ORDER BY 
        CASE name 
          WHEN 'ember' THEN 1
          WHEN 'oathbound' THEN 2
          WHEN 'vowguard' THEN 3
          WHEN 'ascendant' THEN 4
          WHEN 'disciple' THEN 5
          WHEN 'great_one' THEN 6
          ELSE 7
        END
    `);
    return result.rows;
  },

  // Create a new character
  async createCharacter(characterData) {
    const {
      name,
      tier,
      role,
      spd_mph,
      str_lbf,
      def_lbf,
      cut_res_psi,
      rea_ms,
      int_ops,
      wis_cjp,
      vrt_percent,
      end_percent,
      dur_kj,
      weapon_psi_min,
      weapon_psi_max,
      verity_name,
      verity_description,
      intent_bonus,
      special_traits
    } = characterData;

    const result = await query(`
      INSERT INTO characters (
        name, tier, role,
        spd_mph, str_lbf, def_lbf, cut_res_psi, rea_ms,
        int_ops, wis_cjp,
        vrt_percent, end_percent, dur_kj,
        weapon_psi_min, weapon_psi_max,
        verity_name, verity_description,
        intent_bonus, special_traits
      ) VALUES (
        $1, $2, $3,
        $4, $5, $6, $7, $8,
        $9, $10,
        $11, $12, $13,
        $14, $15,
        $16, $17,
        $18, $19
      ) RETURNING *
    `, [
      name, tier, role,
      spd_mph, str_lbf, def_lbf, cut_res_psi, rea_ms,
      int_ops, wis_cjp,
      vrt_percent, end_percent, dur_kj,
      weapon_psi_min, weapon_psi_max,
      verity_name || null, verity_description || null,
      intent_bonus || 1.0, special_traits || []
    ]);

    return result.rows[0];
  },

  // Get all characters
  async getCharacters(limit = 50, offset = 0) {
    const result = await query(`
      SELECT * FROM character_full_stats 
      ORDER BY created_at DESC 
      LIMIT $1 OFFSET $2
    `, [limit, offset]);
    return result.rows;
  },

  // Get character by ID
  async getCharacterById(id) {
    const result = await query(`
      SELECT * FROM character_full_stats WHERE id = $1
    `, [id]);
    return result.rows[0];
  },

  // Test database connection
  async testConnection() {
    try {
      const result = await query('SELECT NOW() as current_time');
      return { success: true, time: result.rows[0].current_time };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }
};

module.exports = { db, pool };