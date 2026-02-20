# QuestionBank — Kubernetes Deployment Guide

This document provides step-by-step instructions for deploying and running the QuestionBank application on Kubernetes.

---

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Quick Start](#quick-start)
3. [Detailed Deployment Steps](#detailed-deployment-steps)
4. [Accessing the Application](#accessing-the-application)
5. [Monitoring and Debugging](#monitoring-and-debugging)
6. [Scaling and Management](#scaling-and-management)
7. [Troubleshooting](#troubleshooting)
8. [Cleanup](#cleanup)

---

## Prerequisites

Before deploying to Kubernetes, ensure you have:

### Required Tools
- **Docker** installed and running
- **Kubernetes cluster** (Docker Desktop with K8s enabled, Minikube, or cloud cluster)
- **kubectl** CLI installed

### Verify Your Setup

```bash
# Check Docker version
docker version

# Check kubectl version
kubectl version --client

# Check Kubernetes cluster
kubectl cluster-info

# Check cluster nodes
kubectl get nodes
```

### Enable Kubernetes on Docker Desktop (if not already enabled)

1. Open **Docker Desktop**
2. Click **Settings** (gear icon) → **Kubernetes** tab
3. Check **"Enable Kubernetes"**
4. Click **"Apply & Restart"**
5. Wait 5-10 minutes for initialization
6. Verify: `kubectl cluster-info`

---

## Quick Start

Deploy everything in one command:

```bash
# From the project root directory
docker build -t questionbank:latest . && \
kubectl apply -f k8s/pvc.yaml && \
kubectl apply -f k8s/deployment.yaml && \
kubectl apply -f k8s/service.yaml && \
kubectl apply -f k8s/ingress.yaml && \
kubectl port-forward svc/questionbank-service 3000:80
```

Then visit: **http://localhost:3000**

---

## Detailed Deployment Steps

### Step 1: Build the Docker Image

The Dockerfile uses a multi-stage build for optimal image size:

```bash
cd /path/to/question-bank
docker build -t questionbank:latest .
```

**What this does:**
- Pulls `node:22-alpine` base image
- Installs dependencies (`npm ci`)
- Builds the Next.js app (`npm run build`)
- Creates a production image with only necessary files
- Sets up a non-root user (`nextjs`) for security

**Verify the image was built:**
```bash
docker images | grep questionbank
```

### Step 2: Create Persistent Volume Claim (PVC)

The PVC provides persistent storage for the JSON database file:

```bash
kubectl apply -f k8s/pvc.yaml
```

**What this creates:**
- A Persistent Volume Claim named `questionbank-pvc`
- Requests 1Gi of storage
- Mounts to `/app/prisma` in containers
- Survives pod restarts and redeployments

**Verify PVC was created:**
```bash
kubectl get pvc
```

Expected output:
```
NAME                STATUS   VOLUME   CAPACITY   ACCESS MODES
questionbank-pvc    Bound    pvc-...  1Gi        RWO
```

### Step 3: Deploy the Application

Deploy the QuestionBank app to Kubernetes:

```bash
kubectl apply -f k8s/deployment.yaml
```

**What this creates:**
- Deployment with 2 replicas (for high availability)
- Containers running on port 3000
- Resource limits:
  - Requests: 100m CPU, 128Mi memory
  - Limits: 500m CPU, 256Mi memory
- Health checks (readiness & liveness probes)
- Persistent volume mounting

**Verify deployment:**
```bash
kubectl get deployment
kubectl get pods
```

**Wait for pods to be ready:**
```bash
kubectl rollout status deployment/questionbank --timeout=2m
```

### Step 4: Expose with Service

Create a service to expose the application:

```bash
kubectl apply -f k8s/service.yaml
```

**Service details:**
- Type: `LoadBalancer` (exposes externally)
- Internal port: 80
- Container port: 3000
- Selector: `app=questionbank`

**Verify service:**
```bash
kubectl get svc questionbank-service
```

### Step 5: Set Up Ingress (Optional)

For HTTP/HTTPS routing via Ingress Controller:

```bash
kubectl apply -f k8s/ingress.yaml
```

**Note:** Requires Ingress Controller to be installed in your cluster (e.g., NGINX Ingress Controller).

**Verify ingress:**
```bash
kubectl get ingress
```

---

## Accessing the Application

### Option 1: Port-Forward (Recommended for Development)

```bash
kubectl port-forward svc/questionbank-service 3000:80
```

Then visit: **http://localhost:3000**

This creates a tunnel from your local machine to the service. Useful for development and testing.

### Option 2: Use NodePort

```bash
kubectl get svc questionbank-service
# Look for the PORT(S) column, e.g., 80:31575/TCP
```

Visit: **http://localhost:31575**

### Option 3: Use Ingress

If you have an Ingress Controller installed and configured DNS:

Visit: **http://questionbank.local** (or your configured hostname)

---

## Monitoring and Debugging

### View Pod Status

```bash
# Get all pods
kubectl get pods

# Get detailed pod info
kubectl get pods -o wide

# Get pod details including conditions
kubectl describe pod <pod-name>
```

### View Logs

```bash
# Stream logs from a specific pod
kubectl logs -f <pod-name>

# View logs from all pods in deployment
kubectl logs -f deployment/questionbank

# View previous logs (if pod crashed)
kubectl logs <pod-name> --previous
```

### Execute Commands Inside a Pod

```bash
# Open a shell in a pod
kubectl exec -it <pod-name> -- /bin/sh

# Run a specific command
kubectl exec <pod-name> -- ls -la /app/prisma
```

### Check Resource Usage

```bash
# View CPU and memory usage
kubectl top pods

# View node resource usage
kubectl top nodes
```

### View Events

```bash
# Recent cluster events
kubectl get events

# Events for a specific pod
kubectl describe pod <pod-name>
```

### Health Checks

The deployment includes two health check probes:

**Readiness Probe:** Checks if the app is ready to receive traffic
- Initial delay: 5 seconds
- Period: 10 seconds
- Path: `/`

**Liveness Probe:** Checks if the app is still alive
- Initial delay: 15 seconds
- Period: 20 seconds
- Path: `/`

If probes fail, Kubernetes will automatically restart the pod.

---

## Scaling and Management

### Scale Replicas

```bash
# Scale to 3 replicas
kubectl scale deployment/questionbank --replicas=3

# Or edit the deployment
kubectl edit deployment questionbank
# Change spec.replicas: 2 to desired number
```

### Update the Image

If you rebuild the Docker image with changes:

```bash
# Rebuild the image
docker build -t questionbank:latest .

# Trigger a rollout (forces pod restart)
kubectl rollout restart deployment/questionbank

# Or use set image
kubectl set image deployment/questionbank questionbank=questionbank:latest --record
```

### View Rollout History

```bash
kubectl rollout history deployment/questionbank

# Rollback to previous version
kubectl rollout undo deployment/questionbank

# Rollback to specific revision
kubectl rollout undo deployment/questionbank --to-revision=1
```

### Update Resource Limits

```bash
kubectl set resources deployment questionbank \
  --limits=cpu=1,memory=512Mi \
  --requests=cpu=200m,memory=256Mi
```

---

## Troubleshooting

### Pods Not Starting (ErrImagePull)

**Problem:** `Failed to pull image "questionbank:latest"`

**Solution 1:** If using local Docker image, add to deployment:
```yaml
imagePullPolicy: Never
```

**Solution 2:** Push image to a registry (Docker Hub, ECR, etc.):
```bash
docker tag questionbank:latest yourusername/questionbank:latest
docker push yourusername/questionbank:latest
```

Then update `deployment.yaml` with the registry URL.

### Pods CrashLooping

**Problem:** Pod crashes immediately after starting

**Check logs:**
```bash
kubectl logs <pod-name>
kubectl logs <pod-name> --previous
```

**Common causes:**
- Application error (check logs)
- Missing environment variables (check deployment.yaml)
- Missing volume mounts

### Service Not Accessible

**Problem:** Can't reach app at localhost:3000

**Check service:**
```bash
kubectl get svc questionbank-service
kubectl describe svc questionbank-service
```

**Verify port-forward is running:**
```bash
# List background processes
jobs -l

# Or use netstat
netstat -ano | grep 3000
```

### PVC Not Binding

**Problem:** PVC stuck in `Pending` state

**Solution:**
```bash
# Check PVC status
kubectl describe pvc questionbank-pvc

# Check available storage
kubectl get pv

# For Docker Desktop, may need to increase storage allocation
# Settings → Resources → Disk Image Size
```

### High Memory/CPU Usage

**Check resource usage:**
```bash
kubectl top pods
kubectl top nodes
```

**Update limits in deployment.yaml:**
```yaml
resources:
  limits:
    cpu: 1000m
    memory: 512Mi
  requests:
    cpu: 250m
    memory: 256Mi
```

---

## Cleanup

### Delete Everything

```bash
# Delete all resources
kubectl delete -f k8s/

# Or delete specific resources
kubectl delete deployment questionbank
kubectl delete svc questionbank-service
kubectl delete pvc questionbank-pvc
kubectl delete ingress questionbank-ingress
```

### Stop Port-Forward

```bash
# Find and kill the process
# On Linux/Mac: pkill -f "port-forward"
# On Windows: taskkill /F /PID <process-id>

# Or if running in foreground, press Ctrl+C
```

### Delete the Docker Image

```bash
docker rmi questionbank:latest
```

---

## File Structure

```
k8s/
├── deployment.yaml    # Deployment configuration (2 replicas)
├── service.yaml       # LoadBalancer service (port 80 → 3000)
├── pvc.yaml          # Persistent Volume Claim (1Gi storage)
└── ingress.yaml      # Ingress configuration (requires Ingress Controller)

Dockerfile            # Multi-stage Docker build
docker-compose.yml    # Local Docker Compose (alternative)
```

---

## Best Practices

1. **Always use tags** - Never use `latest` in production
   ```bash
   docker build -t questionbank:v1.0.0 .
   ```

2. **Use resource limits** - Prevents resource hogging
   ```yaml
   resources:
     limits:
       cpu: 500m
       memory: 256Mi
   ```

3. **Implement health checks** - Already included in deployment

4. **Use persistent volumes** - Data survives pod restarts

5. **Use multiple replicas** - For high availability (2+ pods)

6. **Use namespaces** - Organize resources in production
   ```bash
   kubectl create namespace questionbank
   kubectl apply -f k8s/ -n questionbank
   ```

7. **Monitor and log** - Check logs and metrics regularly
   ```bash
   kubectl logs -f deployment/questionbank
   ```

---

## Advanced Topics

### Using a Real Database

For production, migrate from JSON file to a proper database:

**Update lib/db.ts** to use Prisma with SQL Server or PostgreSQL:

```typescript
import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

// Use prisma instead of JSON file
```

**Add environment variables to deployment:**
```yaml
env:
  - name: DATABASE_URL
    valueFrom:
      secretKeyRef:
        name: db-secret
        key: url
```

**Create secret:**
```bash
kubectl create secret generic db-secret --from-literal=url="postgresql://user:pass@host:5432/db"
```

### ConfigMaps and Secrets

**Store configuration:**
```bash
kubectl create configmap app-config --from-literal=LOG_LEVEL=debug
kubectl create secret generic app-secret --from-literal=API_KEY=secret123
```

**Use in deployment:**
```yaml
env:
  - name: LOG_LEVEL
    valueFrom:
      configMapKeyRef:
        name: app-config
        key: LOG_LEVEL
```

### Helm Charts

For complex deployments, consider using Helm:

```bash
# Install Helm (if not already installed)
# Then create a chart
helm create questionbank-chart

# Deploy with Helm
helm install questionbank ./questionbank-chart
```

---

## Support and Resources

- [Kubernetes Documentation](https://kubernetes.io/docs/)
- [Next.js Deployment](https://nextjs.org/docs/deployment)
- [Docker Documentation](https://docs.docker.com/)
- [Kubectl Cheat Sheet](https://kubernetes.io/docs/reference/kubectl/cheatsheet/)

---

## Quick Reference Commands

```bash
# Deployment
kubectl apply -f k8s/
kubectl delete -f k8s/

# Status
kubectl get pods
kubectl get svc
kubectl get deployment

# Debugging
kubectl logs -f <pod-name>
kubectl describe pod <pod-name>
kubectl exec -it <pod-name> -- /bin/sh

# Scaling
kubectl scale deployment/questionbank --replicas=3

# Port-forward
kubectl port-forward svc/questionbank-service 3000:80

# Cleanup
kubectl rollout restart deployment/questionbank
```