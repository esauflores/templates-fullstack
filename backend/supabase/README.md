# Supabase Backend

Supabase deployment on Kubernetes using Helm + Ansible.

## Prerequisites

- Kubernetes cluster (K3s or similar)
- kubectl configured
- Helm 3.x

## Commands

```bash
# Deploy Supabase
task backend:supabase:up

# Check pod status
task backend:supabase:check

# View logs
task backend:supabase:logs

# View logs for specific pod
task backend:supabase:logs POD=supabase-db-0

# Restart services
task backend:supabase:restart

# Stop services (preserves data)
task backend:supabase:down

# Destroy everything (DELETES ALL DATA)
task backend:supabase:destroy
```

## Environment Options

```bash
# Development (local kubernetes)
task backend:supabase:up ENV=dev TARGET_HOST=local

# Production (remote k3s)
task backend:supabase:up ENV=prod TARGET_HOST=k3s
```

## Configuration

Helm values are stored in `.secrets/{env}/backend/supabase.values.yml`.

Key settings:
- `secret.jwt.anonKey` - Anonymous API key
- `secret.jwt.serviceKey` - Service role key
- `secret.dashboard.password` - Dashboard password
- `kong.ingress.hostname` - API hostname

## Architecture

```
Kubernetes Cluster
├── PostgreSQL (StatefulSet)
├── Kong API Gateway (Deployment)
├── Auth Service (Deployment)
├── REST API (Deployment)
├── Realtime (Deployment)
├── Storage (Deployment)
└── Dashboard (Deployment)
```
