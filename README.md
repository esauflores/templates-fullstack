# Template Webapp

Full-stack webapp template with Supabase backend and Tauri desktop/mobile support.

## Stack

- **Frontend**: React + Vite + Tailwind CSS
- **Desktop/Mobile**: Tauri (wraps web app for all platforms)
- **Backend**: Supabase (PostgreSQL, Auth, Storage)
- **Infrastructure**: Kubernetes (K3s) + Helm + Ansible
- **Secrets**: SOPS + age + 1Password

## Project Structure

```
.
├── frontend/
│   └── app/                 # React + Tauri app
│       ├── src/             # React components
│       ├── lib/             # Shared utilities (supabase client)
│       └── src-tauri/       # Tauri config (Rust wrapper)
├── backend/
│   └── supabase/            # Supabase Helm deployment
├── .secrets/
│   ├── dev/                 # Development secrets
│   └── prod/                # Production secrets
├── Taskfile.yml             # Task automation
└── mise.toml                # Tool versions
```

## Prerequisites

```bash
# Install mise (tool version manager)
curl https://mise.run | sh

# Install all tools
mise install

# Linux: Install Tauri dependencies
sudo pacman -S webkit2gtk-4.1 base-devel curl wget openssl
```

## Quick Start

```bash
# Install frontend dependencies
task frontend:app:install

# Start development server
task frontend:app:dev
```

## Commands

### Frontend

```bash
task frontend:app:dev           # Web dev server
task frontend:app:dev:desktop   # Desktop dev (Tauri)
task frontend:app:build         # Build for web
task frontend:app:build:desktop # Build desktop app
```

### Backend (Supabase on Kubernetes)

```bash
task backend:supabase:up        # Deploy Supabase
task backend:supabase:down      # Stop services
task backend:supabase:check     # Check pod status
task backend:supabase:logs      # View logs
```

### Secrets

```bash
task secrets:generate-key ENV=dev LAYER=frontend   # Generate encryption key
task secrets:encrypt-secrets ENV=dev LAYER=frontend # Encrypt secrets
task secrets:decrypt-secrets ENV=dev LAYER=frontend # Decrypt secrets
```

## Environment Variables

Frontend secrets are in `.secrets/{env}/frontend/app.env`:

```env
VITE_SUPABASE_URL=https://your-supabase-url
VITE_SUPABASE_ANON_KEY=your-anon-key
```

## Building for Platforms

```bash
# Desktop (Linux/Mac/Windows)
task frontend:app:build:desktop

# Mobile (requires additional setup)
cd frontend/app
bun run tauri android init
bun run tauri android build
bun run tauri ios init
bun run tauri ios build
```

## License

MIT
