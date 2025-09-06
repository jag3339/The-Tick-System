# Crown Eclipse Battle System - Master Index

## Document Map & Relationships

```mermaid
graph TB
    A[Crown Eclipse Index] --> B[Core Combat Mechanics]
    A --> C[Database Implementation]
    A --> D[Project Documentation]
    
    B --> E[Tick System Stats]
    B --> F[Guns]
    B --> G[Hybrid stats]
    B --> H[Sample Stat Blocks]
    
    C --> I[Database Tables]
    C --> J[Sample Data Tables]
    
    D --> K[What Claude Did]
    
    E -.->|implements| I
    F -.->|implements| J
    G -.->|implements| J
    H -.->|implements| J
```

## Core Game Design Theory

### 📊 [[Tick System Stats]] - Foundation Document
**The definitive guide to Crown Eclipse combat mechanics**

**Key Topics:**
- Core stat definitions (STR, DEF, SPD, REA, END, etc.)
- Attack resolution flow (4-step process)
- Force vs Pressure mechanics
- Mental stat integration (INT/WIS)
- Foresight evolution system

**Links to:**
- [[Sample Stat Blocks]] - Character examples using these mechanics
- [[Guns]] - Firearm-specific implementation
- [[Hybrid stats]] - Melee weapon implementation
- [[Database Tables]] - Technical schema based on these rules

---

### 🔫 [[Guns]] - Firearm Combat System  
**Physics-based firearm damage using real ballistics**

**Key Topics:**
- Muzzle velocity and projectile mass calculations
- PSI penetration vs armor systems
- Speed/Reaction evasion for bullets
- Complete gun damage table (civilian → anti-Sovereign)

**Database Implementation:**
- See [[Sample Data Tables#Weapon Arsenal]] for implemented firearms
- 9mm Service Pistol, .50 BMG Rifle, Hunter Rail Rifle in database

**Related Mechanics:**
- [[Tick System Stats#Attack Resolution Flow]] - How gun damage is resolved
- [[Hybrid stats]] - Contrasts with melee weapon mechanics

---

### ⚔️ [[Hybrid stats]] - Melee Weapon System
**True Damage mechanics combining Force and Pierce damage**

**Key Topics:**
- Hybrid weapon theory (blunt + pierce damage)
- Weight class scaling and stat requirements  
- Mental multipliers (INT/WIS) for all weapons
- Legendary weapon templates and examples

**Database Implementation:**
- [[Sample Data Tables#Weapon Arsenal]] shows implemented versions
- Skybreaker (3,000 lb staff) and Cataclysm (12,000 lb club) in database

**Notable Examples:**
- Vhorrigal's Root Club → Database: "Cataclysm" (28.8M PSI)
- Skybreaker Staff → Database: 3,000 lb extreme weapon
- True Damage formula → Database: stored procedures

---

### 👥 [[Sample Stat Blocks]] - Character Progression
**Official character examples across all tiers**

**Tier Progression:**
- **Ember:** Rookie Soldier (150 lbf, 12 mph)
- **Oathbound:** Elite Operative (500 lbf, 28 mph)
- **Vowguard:** Water Runner (3,000 lbf, 67 mph, Tidal Step Verity)
- **Ascendant:** Island Striker (12,000 lbf, 200 mph, Dimensional Cut)
- **Disciple:** Reality Shaper (60,000 lbf, 600 mph, World Forge)
- **Great One:** Vhorrigal (200,000 lbf, 200 mph, Bloodmother's Will)

**Database Implementation:**
- All these characters exist in [[Sample Data Tables#Character Roster]]
- Complete with calculated mental multipliers and equipment relationships

---

## Database Implementation

### 🏗️ [[Database Tables]] - Technical Schema
**Complete PostgreSQL database design implementing Crown Eclipse**

**Key Features:**
- 8 tables/views implementing full battle system
- Auto-calculated fields (mental multipliers, unit conversions)
- Proper constraints and data integrity
- Combat resolution stored procedures

**Main Tables:**
- `characters` - All Crown Eclipse stats with generated fields
- `weapons` - Force/Pierce mechanics with scaling factors
- `armor` - DEF/CUT_RES protection system
- `tiers` - Stat range definitions for each tier
- `combat_logs` - Battle resolution tracking

**Views & Functions:**
- `character_full_stats` - Enhanced character data with dodge scores
- `calculate_true_damage()` - Combat calculation utility
- `can_wield_weapon()` - Equipment validation

---

### 📈 [[Sample Data Tables]] - Live Database Content  
**Actual data from the running PostgreSQL database**

**Character Roster (11 total):**
- Representatives from every tier (Ember → Great One)
- Live mental multiplier calculations
- Verity power implementations

**Weapon Arsenal:**
- Light: Combat Dagger (70K PSI), 9mm Pistol (7.2K PSI)
- Heavy: Warhammer (80% blunt force)
- Extreme: Cataclysm (28.8M PSI), Hunter Rail Rifle (6.2M PSI)

**Combat Examples:**
- Vowguard vs Oathbound resolution
- Disciple vs Ascendant overwhelming force
- Utility function examples

---

## Project Documentation

### 🛠️ [[What Claude Did]] - Implementation Summary
**Complete overview of database setup and Docker integration**

**What Was Built:**
- Raw SQL database with full Crown Eclipse integration
- Docker composition with health checks and volume mounts
- All 11 sample characters and legendary weapons
- PostgreSQL optimization and best practices

**Files Created:**
- `backend/db/init/01-schema.sql` - Complete database schema
- `backend/db/init/02-seed-data.sql` - All sample data
- Updated `docker-compose.yml` with proper configuration
- Documentation and setup guides

**Recommendation:** Hybrid approach - keep raw SQL for complex mechanics, add Prisma for CRUD operations

---

## Navigation Guide

### By Topic

**Combat Resolution:**
Start with [[Tick System Stats#Attack Resolution Flow]] → See [[Sample Stat Blocks]] for examples → Check [[Database Tables#Combat Logs Table]] for implementation

**Weapon Design:**
Read [[Hybrid stats#True Damage Formula]] → Compare with [[Guns#Gun Damage Framework]] → See implemented versions in [[Sample Data Tables#Weapon Arsenal]]

**Character Creation:**
Study [[Sample Stat Blocks]] tiers → Understand progression in [[Database Tables#Tiers Table]] → See live examples in [[Sample Data Tables#Character Roster]]

**Database Development:**
Review [[What Claude Did]] setup → Study [[Database Tables]] schema → Query [[Sample Data Tables]] for actual data

### By Complexity Level

**Beginner:** [[What Claude Did]] → [[Sample Stat Blocks]] → [[Sample Data Tables]]

**Intermediate:** [[Tick System Stats]] → [[Database Tables]] → Combat examples

**Advanced:** [[Hybrid stats]] + [[Guns]] mechanics → Database stored procedures → Custom weapon/character creation

### Cross-References Summary

1. **[[Tick System Stats]]** ↔ All other documents (foundation)
2. **[[Guns]]** ↔ [[Sample Data Tables]] (firearms implementation)  
3. **[[Hybrid stats]]** ↔ [[Sample Data Tables]] (melee weapons, legendary items)
4. **[[Sample Stat Blocks]]** ↔ [[Sample Data Tables]] (character implementations)
5. **[[Database Tables]]** ↔ [[What Claude Did]] (technical implementation)
6. **All theory docs** ↔ **All database docs** (complete system integration)

---

## Quick Reference

**Need combat rules?** → [[Tick System Stats]]  
**Want character examples?** → [[Sample Stat Blocks]] or [[Sample Data Tables]]  
**Building weapons?** → [[Guns]] + [[Hybrid stats]]  
**Database development?** → [[What Claude Did]] + [[Database Tables]]  
**See actual data?** → [[Sample Data Tables]]

**Most Important Documents:**
1. [[Tick System Stats]] - Combat foundation
2. [[Sample Data Tables]] - Live implementation  
3. [[Database Tables]] - Technical reference

**Start Here for New Users:** [[What Claude Did]] → [[Sample Stat Blocks]] → [[Tick System Stats]]