# QuestionBank — Claude Code Configuration

## Project Overview

**QuestionBank** is a full-featured question bank management system built with **Next.js 16** (App Router), TypeScript, and Tailwind CSS. It provides a complete CRUD interface for managing questions with filtering, pagination, and categorization.

**Key Features:**
- Question list with pagination and filtering (search, category, difficulty)
- Create, read, update, and delete questions
- Question detail view
- Server-side rendering with Next.js Server Components
- Server Actions for data mutations
- Docker and Kubernetes ready
- Terraform support for Docker deployments

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript 5 |
| Styling | Tailwind CSS 4 + CSS Variables |
| Database | JSON file (dev) — Migrate to SQL Server/PostgreSQL for production |
| ORM (optional) | Prisma 7.4.0 |
| Icons | Lucide React |
| Containerization | Docker, Docker Compose, Kubernetes |
| Infrastructure | Terraform (Docker provider) |

## Project Structure

```
app/
├── page.tsx                      # Home: Question list with pagination & filters
├── layout.tsx                    # Global layout + nav bar
├── globals.css                   # Design system / CSS variables
├── api/
│   └── questions/
│       ├── route.ts              # API endpoints (GET, POST)
│       └── [id]/route.ts         # API endpoints (GET, PUT, DELETE)
├── components/
│   ├── FilterBar.tsx             # Search + category + difficulty filters
│   ├── Pagination.tsx            # Page navigation
│   ├── QuestionCard.tsx          # Card shown in grid
│   └── QuestionForm.tsx          # Shared new/edit form
└── questions/
    ├── new/page.tsx              # New question form
    └── [id]/
        ├── page.tsx              # Question detail view
        ├── edit/page.tsx         # Edit form
        └── DeleteButton.tsx      # Client-side delete with confirmation

lib/
├── db.ts                         # Data access layer (JSON file — swap with Prisma for production)
└── actions.ts                    # Server Actions (create, update, delete)

types/
└── index.ts                      # TypeScript types and interfaces

k8s/                              # Kubernetes manifests
terraform/                        # Terraform Docker deployment
prisma/                           # Prisma schema files
.env                              # Environment variables
Dockerfile                        # Multi-stage Docker build
docker-compose.yml                # Local Docker Compose setup
tsconfig.json                     # TypeScript configuration
```

## Key Files Reference

- **lib/db.ts** — Data access layer. Currently uses JSON file; recommended to migrate to Prisma + SQL Server/PostgreSQL for production
- **lib/actions.ts** — Server Actions for mutations
- **app/page.tsx** — Home page with question list
- **types/index.ts** — Question type definitions
- **docker-compose.yml** — Local development with Docker

## Running Locally

```bash
npm install
npm run dev
# Open http://localhost:3000
```

## Development Scripts

- `npm run dev` — Start dev server (http://localhost:3000)
- `npm run build` — Build for production
- `npm start` — Start production server
- `npm run lint` — Run ESLint

## Docker & Deployment

**Local Docker:**
```bash
docker compose up --build
```

**Kubernetes:**
```bash
docker build -t questionbank:latest .
kubectl apply -f k8s/pvc.yaml
kubectl apply -f k8s/deployment.yaml
kubectl apply -f k8s/service.yaml
kubectl apply -f k8s/ingress.yaml
```

**Terraform (Docker):**
```bash
cd terraform
terraform init
terraform plan
terraform apply
```

## Database Migration

The app currently uses a JSON file (`prisma/db.json`) for storage. For production, migrate to a proper database:

**Option A — SQL Server (recommended if coming from .NET background):**
- Install Prisma: `npm install @prisma/client prisma`
- Update `prisma/schema.prisma` to use `sqlserver` provider
- Connection string format: `sqlserver://host:1433;database=QuestionBank`
- Alternatively, expose a **.NET Core WebAPI** and call it from Next.js server-side

**Option B — PostgreSQL (cloud-friendly):**
- Update `prisma/schema.prisma` to use `postgresql` provider
- Easy to host on Azure, Railway, or Supabase

## Environment Variables

- `.env` file in root (checked in for reference)
- Add database connection strings as needed

## Coding Conventions

- TypeScript strict mode enabled
- Use Server Components for data fetching
- Use Server Actions for mutations
- Tailwind CSS for styling with custom CSS variables
- Component files in `app/components/` or collocated with routes

## Notes for Claude

- The project is ready for SQL Server migration if needed
- Kubernetes and Terraform setups are complete and tested
- Docker image builds with multi-stage process for optimization
- All API routes and Server Actions follow Next.js best practices