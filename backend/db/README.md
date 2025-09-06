# Crown Eclipse Character Creator - Database Setup

This directory contains the database configuration and initialization scripts for the Character Creator application based on the Crown Eclipse Battle System.

## Directory Structure

```
db/
├── init/               # Database initialization scripts (auto-executed by PostgreSQL)
│   ├── 01-schema.sql  # Database schema creation
│   └── 02-seed-data.sql # Sample data insertion
├── config/
│   └── postgresql.conf # PostgreSQL configuration
├── scripts/           # Utility scripts for database management
├── backups/           # Database backup storage
└── README.md          # This file
```

## Quick Start

1. Copy the environment template:
   ```bash
   cp .env.example .env
   ```

2. Edit `.env` with your desired database credentials

3. Start the database:
   ```bash
   # Start only PostgreSQL
   docker-compose up postgres
   
   # Or start with PgAdmin for database management
   docker-compose --profile tools up
   ```

4. The database will be automatically initialized with:
   - Crown Eclipse Battle System schema
   - Sample characters from all tiers (Ember → Great One)
   - Sample weapons including legendary items
   - Sample armor and equipment relationships

## Database Schema Overview

### Core Tables

- **`tiers`** - Tier definitions (Ember, Oathbound, Vowguard, Ascendant, Disciple, Great One)
- **`characters`** - Character stats and information
- **`weapons`** - Weapon definitions with Force/Pierce mechanics
- **`armor`** - Armor with DEF/CUT_RES ratings
- **`character_equipment`** - Equipment relationships
- **`combat_logs`** - Battle history and results

### Key Features

- **Physical Stats**: SPD (mph), STR (lbf), DEF (lbf), CUT_RES (PSI), REA (ms)
- **Mental Stats**: INT (OPS), WIS (CJP) with automatic mental multiplier calculation
- **Combat Stats**: VRT (%), END (%), DUR (kJ)
- **Calculated Fields**: Automatic unit conversions (lbf ↔ kN, mph → ft/6s)
- **Data Integrity**: ENUMs, constraints, and foreign key relationships
- **Performance**: Proper indexing for common queries

## Sample Characters

The database includes characters from all tiers:

- **Ember**: Rookie Soldier, Street Fighter
- **Oathbound**: Elite Operative, Special Forces  
- **Vowguard**: Water Runner, Storm Guard
- **Ascendant**: Island Striker, Void Walker
- **Disciple**: Reality Shaper, Temporal Blade
- **Great One**: Vhorrigal (with Cataclysm weapon)

## Weapon Examples

From basic civilian weapons to legendary items:

- **Standard**: Combat Dagger, Longsword, Warhammer
- **Firearms**: 9mm Pistol → .50 BMG Rifle → Hunter Rail Rifle
- **Legendary**: Skybreaker (3,000 lb staff), Cataclysm (Vhorrigal's club)

## Database Management

### Accessing the Database

```bash
# Direct psql connection
psql -h localhost -U user -d characters

# Using PgAdmin (if started with --profile tools)
# Open http://localhost:8080
```

### Backup and Restore

```bash
# Create backup
docker-compose exec postgres pg_dump -U user characters > backups/backup_$(date +%Y%m%d_%H%M%S).sql

# Restore backup
docker-compose exec -T postgres psql -U user characters < backups/your_backup.sql
```

### Useful Queries

```sql
-- View all characters with their tier information
SELECT * FROM character_full_stats ORDER BY tier;

-- Check weapon effectiveness ratings
SELECT name, weapon_type, base_effectiveness FROM weapon_effectiveness ORDER BY base_effectiveness DESC;

-- Calculate true damage for a character-weapon combo
SELECT calculate_true_damage(str_lbf, weapon_psi_max, 50, 50, mental_multiplier) as true_damage
FROM characters WHERE name = 'Reality Shaper';

-- Check if character can wield a weapon
SELECT can_wield_weapon(str_lbf, spd_mph, int_ops, wis_cjp, 60000, 500, 800, 150) as can_wield_skybreaker
FROM characters WHERE name = 'Temporal Blade';
```

## Environment Variables

Key variables you can customize in `.env`:

- `POSTGRES_USER/PASSWORD/DB` - Database credentials
- `POSTGRES_PORT` - Database port (default: 5432)
- `PGADMIN_EMAIL/PASSWORD` - PgAdmin login (if using tools profile)

## Troubleshooting

### Container won't start
- Check if port 5432 is already in use: `lsof -i :5432`
- Verify environment variables in `.env`

### Schema errors
- Initialization scripts run only on first container creation
- To reset: `docker-compose down -v && docker-compose up`

### Performance issues
- Adjust memory settings in `postgresql.conf`
- Monitor with: `docker-compose exec postgres pg_stat_activity`

## Development Notes

- Scripts in `init/` run in alphabetical order during first container creation
- Schema changes require container recreation (`docker-compose down -v`)
- Use `character_full_stats` view for most queries instead of raw `characters` table
- Combat resolution follows the 4-step Crown Eclipse process (Impact → Penetration → Dodge → Endurance)