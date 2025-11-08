# Employee Performance Analytics Dashboard

Production-ready full-stack AI-powered dashboard untuk menganalisis dan meningkatkan produktivitas karyawan dengan insights yang actionable dan real-time.

## 🚀 Tech Stack

- **Frontend**: Next.js 16 (App Router), TypeScript, Tailwind CSS, shadcn/ui
- **Backend**: Next.js API Routes
- **Database**: PostgreSQL 15+
- **ORM**: Sequelize dengan TypeScript
- **AI/ML**: Anthropic Claude API untuk insights
- **Authentication**: NextAuth.js v5 dengan JWT
- **Charts**: Recharts
- **State Management**: Zustand
- **Validation**: Zod

## ✨ Features

### Core Features (Implemented)

- ✅ Multi-role authentication system (Admin, Manager, Employee)
- ✅ Secure login dengan bcrypt password hashing
- ✅ JWT-based session management
- ✅ Role-based access control (RBAC)
- ✅ Database models dan migrations
- ✅ AI-powered performance analysis menggunakan Claude API
- ✅ RESTful API endpoints
- ✅ Responsive UI dengan Tailwind CSS

### API Endpoints

- `POST /api/auth/register` - Register new user
- `POST /api/auth/[...nextauth]` - NextAuth authentication
- `GET /api/dashboard` - Dashboard statistics
- `GET /api/employees` - List employees (with filtering & pagination)
- `GET /api/insights/[employeeId]` - Generate AI insights for employee

## 📋 Prerequisites

- Node.js 18+ dan npm/yarn
- PostgreSQL 15+
- Anthropic API Key (untuk AI features)

## 🛠️ Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Setup PostgreSQL Database

Buat database baru di PostgreSQL:

```sql
CREATE DATABASE employee_performance_db;
```

### 3. Configure Environment Variables

Copy `.env.local.example` ke `.env.local` dan update values:

```bash
cp .env.local.example .env.local
```

Edit `.env.local`:

```env
# Database Configuration
DB_HOST=127.0.0.1
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=your_postgres_password
DB_NAME=employee_performance_db

# NextAuth Configuration
NEXTAUTH_SECRET=generate-with-openssl-rand-base64-32
NEXTAUTH_URL=http://localhost:3000

# Anthropic Claude API
ANTHROPIC_API_KEY=your-anthropic-api-key-here

# Application Configuration
NODE_ENV=development
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

**Generate NEXTAUTH_SECRET:**

```bash
openssl rand -base64 32
```

**Get Anthropic API Key:**
- Sign up at https://console.anthropic.com/
- Create new API key di Account Settings

### 4. Run Database Migrations

```bash
npx sequelize-cli db:migrate
```

This will create all necessary tables.

### 5. Seed Database (Optional)

Populate database dengan sample data untuk testing:

```bash
npx sequelize-cli db:seed:all
```

This creates:
- 5 departments (Engineering, Sales, Marketing, HR, Operations)
- 3 admins, 5 managers, 20 employees
- 3 months of performance data
- Sample tasks and goals

### 6. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) di browser.

## 👤 Demo Credentials

After seeding:

**Admin:**
- Email: `admin1@company.com`
- Password: `password123`

**Manager:**
- Email: `manager.eng@company.com`
- Password: `password123`

**Employee:**
- Email: `emp1@company.com`
- Password: `password123`

## 📁 Project Structure

```
/employee-performance-analitycs
├── /app                        # Next.js App Router
│   ├── /api                   # API routes
│   ├── /dashboard            # Dashboard page
│   └── /login                # Login page
├── /lib
│   ├── /ai                   # Claude AI service
│   ├── /auth                 # NextAuth config
│   ├── /db                   # Database connection
│   ├── /models               # Sequelize models
│   └── /utils                # Utility functions
├── /types                     # TypeScript types
├── /migrations                # Database migrations
├── /seeders                   # Database seeders
└── /components                # React components
```

## 🗄️ Database Schema

- **Users** - User accounts with roles
- **Employees** - Employee profiles
- **Departments** - Department information
- **Performance Metrics** - Performance tracking data
- **Tasks** - Task management
- **Goals** - Employee goals
- **AI Insights** - AI-generated insights
- **Attendance** - Attendance records

## 🚀 Deployment

### Vercel (Recommended)

1. Push code ke GitHub
2. Import project ke Vercel
3. Configure environment variables
4. Setup PostgreSQL database (Vercel Postgres/Neon/Supabase)
5. Run migrations
6. Deploy!

## 📝 Development Commands

```bash
npm run dev          # Run development server
npm run build        # Build for production
npm start            # Start production server
npm run lint         # Run linter

# Database commands
npx sequelize-cli db:migrate          # Run migrations
npx sequelize-cli db:seed:all         # Seed database
npx sequelize-cli db:migrate:undo     # Rollback migration
```

## 📄 License

MIT License

---

Built with ❤️ using Next.js, TypeScript, and Claude AI
