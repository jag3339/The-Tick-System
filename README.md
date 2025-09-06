# Crown Eclipse Character Creator

A full-stack web application for creating and managing Crown Eclipse RPG characters with tier-based constraints and database persistence.

## 🚀 Quick Start

### Option 1: Docker Compose (Recommended)

```bash
# Start everything
./start.sh
```

Or manually:
```bash
# Start all services  
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

### Option 2: Development Mode

```bash
# Start database
docker-compose up -d postgres

# Terminal 1 - Backend API
cd backend
npm install
npm start

# Terminal 2 - Frontend  
cd frontend
npm install
npm run dev
```

## 📍 Service URLs

- **Frontend**: http://localhost:3000 (React character creator)
- **Backend API**: http://localhost:3001 (Express.js + PostgreSQL)  
- **Database**: PostgreSQL on port 5432
- **PgAdmin** (optional): http://localhost:8080

## 🎮 Features

### Character Creation
- **Tier-based validation**: Stats automatically constrained by tier (Ember → Great One)
- **Real-time preview**: Live updates as you build your character
- **Crown Eclipse integration**: Mental multipliers, unit conversions, damage calculations
- **Verity powers**: Tier-appropriate supernatural abilities
- **Database persistence**: Characters saved to PostgreSQL

### Backend API
- `GET /api/tiers` - Tier constraints for validation
- `POST /api/characters` - Create new characters
- `GET /api/characters` - List all characters
- `GET /health` - Service health check

## 🏗️ Architecture

```
Frontend (React/TypeScript) 
    ↓ HTTP API calls
Backend (Express.js/Node.js)
    ↓ SQL queries  
Database (PostgreSQL)
```

### Tech Stack
- **Frontend**: React 18, TypeScript, Tailwind CSS, Vite, React Hook Form, Zod
- **Backend**: Express.js, PostgreSQL (pg), CORS, Docker
- **Database**: PostgreSQL 15 with Crown Eclipse schema
- **Deployment**: Docker Compose

## 🛠️ Development

### Prerequisites
- Docker & Docker Compose
- Node.js 20+ (for local development)
- Git

### Database Schema
The database includes:
- **Tiers**: Ember, Oathbound, Vowguard, Ascendant, Disciple, Great One
- **Characters**: Full stat blocks with calculated fields
- **Sample Data**: Pre-loaded characters and weapons

### Environment Configuration
Copy `.env.example` to `.env` and customize:

```env
POSTGRES_USER=user
POSTGRES_PASSWORD=your_secure_password_here  
POSTGRES_DB=characters
PORT=3001
```

## 📂 Project Structure

```
character-creator/
├── frontend/               # React application
│   ├── src/
│   │   ├── components/    # UI components
│   │   ├── types/         # TypeScript definitions
│   │   ├── utils/         # Crown Eclipse calculations
│   │   └── api/           # HTTP client
├── backend/               # Express.js API
│   ├── src/
│   │   ├── routes/        # API endpoints
│   │   ├── db.js          # Database connection
│   │   └── server.js      # Express app
│   └── Dockerfile
├── backend/db/init/       # Database initialization
│   ├── 01-schema.sql      # Crown Eclipse schema
│   └── 02-seed-data.sql   # Sample characters/weapons
├── Obsidian Vault/        # Game documentation
└── docker-compose.yml     # Service orchestration
```

## 🔧 Commands

```bash
# Start all services
./start.sh

# Development mode
docker-compose up -d postgres
npm run dev  # (in frontend/)
npm start    # (in backend/)

# Build for production  
docker-compose up --build

# Database management
docker-compose up pgadmin  # Access at localhost:8080

# View service logs
docker-compose logs -f backend
docker-compose logs -f postgres

# Stop everything
docker-compose down
```

## 📊 Crown Eclipse Game System

This character creator implements the Crown Eclipse battle system featuring:

- **Tier System**: 6 power levels from street-level to world-shaping
- **Combat Stats**: Speed, Strength, Defense, Cut Resistance, Reaction Time
- **Mental Stats**: Intelligence (OPS) and Wisdom (CJP) with calculated multipliers
- **Verity Powers**: Supernatural abilities that scale with tier
- **Weapon Integration**: PSI-based damage calculations
- **Balanced Progression**: Each tier represents a significant power jump

## 🚀 Deployment

### Production Checklist
- [ ] Update environment variables for production
- [ ] Enable HTTPS/SSL termination  
- [ ] Set up database backups
- [ ] Configure logging and monitoring
- [ ] Add rate limiting and security headers

### Hosting Options
- **Docker VPS**: Single server with Docker Compose
- **Cloud Platform**: Railway, Render, or similar for backend + Vercel for frontend
- **Kubernetes**: For high availability and scaling

---

**Status**: ✅ Complete working application  
**License**: MIT  
**Author**: Character Creator Team