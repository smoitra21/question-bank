# QuestionBank — Next.js App

A full-featured question bank management system built with **Next.js 16 App Router**, using **Server Components**, **Server Actions**, and a JSON file database.

## 📦 Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS + CSS Variables |
| Database | JSON file (dev) → **Recommended: SQL Server / PostgreSQL** |
| ORM (recommended) | Prisma or Entity Framework via API |

---

## 🗄️ Database Recommendation

For production with your .NET background, I recommend:

**Option A — SQL Server (your comfort zone):**
- Swap `lib/db.ts` with a Prisma + SQL Server setup
- Connection string: `sqlserver://host:1433;database=QuestionBank`
- Or expose a **.NET Core API** (WebAPI) and call it from Next.js server-side

**Option B — PostgreSQL (cloud-friendly):**
- Works great with Prisma
- Easy to host on Azure, Railway, Supabase

**Option C — Keep JSON for prototyping**, promote to DB when ready

---

## 🚀 Running Locally

```bash
npm install
npm run dev
# Open http://localhost:3000
```

---

## 🐳 Docker

```bash
# Build and run
docker compose up --build

# Stop
docker compose down
```

---

## 🏗️ Terraform (Docker provider)

```bash
cd terraform
terraform init
terraform plan
terraform apply
```

---

## ☸️ Kubernetes

```bash
# Build image first
docker build -t questionbank:latest .

# Apply manifests
kubectl apply -f k8s/pvc.yaml
kubectl apply -f k8s/deployment.yaml
kubectl apply -f k8s/service.yaml
kubectl apply -f k8s/ingress.yaml

# Check status
kubectl get pods
kubectl get services
```

### Debugging in Kubernetes

```bash
# Get pod name
kubectl get pods

# Stream logs
kubectl logs -f <pod-name>

# Exec into pod
kubectl exec -it <pod-name> -- /bin/sh

# Port-forward for local access (bypass ingress)
kubectl port-forward <pod-name> 3000:3000

# Describe pod for events/errors
kubectl describe pod <pod-name>

# Check resource usage
kubectl top pods

# VSCode: Install "Kubernetes" extension by Microsoft
# Then right-click any pod → "Attach Visual Studio Code"
# This gives you a full debugger inside the pod!
```

---

## 📁 Project Structure

```
app/
├── page.tsx                  # Screen 1: Question list with pagination & filters
├── layout.tsx                # Nav bar, global layout
├── globals.css               # Design system / CSS variables
├── components/
│   ├── QuestionCard.tsx      # Card shown in grid
│   ├── FilterBar.tsx         # Search + category + difficulty filters
│   ├── Pagination.tsx        # Page navigation
│   └── QuestionForm.tsx      # Shared new/edit form
└── questions/
    ├── new/page.tsx          # New question form
    └── [id]/
        ├── page.tsx          # Screen 2: Question detail
        ├── edit/page.tsx     # Edit form
        └── DeleteButton.tsx  # Client-side delete with confirm

lib/
├── db.ts                     # Data access layer (swap with Prisma for production)
└── actions.ts                # Server Actions (create, update, delete)

k8s/                          # Kubernetes manifests
terraform/                    # Terraform Docker deployment
Dockerfile                    # Multi-stage Docker build
docker-compose.yml            # Local Docker Compose
```

---

## 🔄 Migrating to SQL Server (Prisma)

```typescript
// lib/db.ts replacement with Prisma + SQL Server
import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

// prisma/schema.prisma
datasource db {
  provider = "sqlserver"
  url      = env("DATABASE_URL")
}
```

```
DATABASE_URL="sqlserver://localhost:1433;database=QuestionBank;user=sa;password=YourPassword;trustServerCertificate=true"
```
