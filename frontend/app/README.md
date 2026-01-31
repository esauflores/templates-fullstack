# Frontend App

React + Vite + Tailwind CSS app with Tauri wrapper for desktop/mobile.

## Development

```bash
# Install dependencies
bun install

# Web development
bun run dev

# Desktop development (requires Tauri deps)
bun run tauri dev
```

## Build

```bash
# Web build
bun run build

# Desktop build
bun run tauri build
```

## Structure

```
.
├── src/              # React components
├── lib/              # Utilities
│   └── supabase.ts   # Supabase client
├── src-tauri/        # Tauri (Rust wrapper)
└── dist/             # Build output
```

## Path Aliases

- `@/*` → `./src/*`
- `@lib/*` → `./lib/*`

```tsx
import { supabase } from "@lib/supabase";
```

## Environment Variables

Create `.env.local` or use secrets from `.secrets/dev/frontend/app.env`:

```env
VITE_SUPABASE_URL=https://your-supabase-url
VITE_SUPABASE_ANON_KEY=your-anon-key
```
