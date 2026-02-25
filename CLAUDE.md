# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run setup        # First-time setup: install deps + prisma generate + migrations
npm run dev          # Start dev server (Turbopack)
npm run build        # Production build
npm run lint         # ESLint
npm run test         # Run all Vitest tests
npm run db:reset     # Reset database (destructive)
```

Environment: copy `.env.example` to `.env`. `ANTHROPIC_API_KEY` is optional — without it the app runs in mock mode using static template components.

## Architecture

**UIGen** is an AI-powered React component generator. Users describe UI in a chat, Claude generates files into a virtual filesystem, and the result is rendered live in a sandboxed iframe.

### Request Flow

1. User message → `POST /api/chat` (`src/app/api/chat/route.ts`)
2. Vercel AI SDK streams Claude's response with tool calls
3. Claude calls `str_replace_editor` or `file_manager` tools to create/edit virtual files
4. `FileSystemContext` applies tool results to in-memory file tree
5. `PreviewFrame` injects files into an iframe using a dynamic import map
6. On completion, project (messages + filesystem JSON) is persisted to SQLite via Prisma

### Key Abstractions

**Virtual File System** (`src/lib/file-system.ts`): In-memory Map-based tree. All paths are absolute (`/App.jsx`). Serializes to JSON for database storage. `/App.jsx` is the required entry point for preview.

**Provider** (`src/lib/provider.ts`): Selects real Anthropic model or mock provider based on `ANTHROPIC_API_KEY` presence.

**JSX Transformer** (`src/lib/transform/jsx-transformer.ts`): Babel standalone transforms JSX to JS for the iframe preview.

**Contexts**: Two contexts wrap the entire app:
- `FileSystemContext` — virtual filesystem state + tool call handlers
- `ChatContext` — wraps Vercel AI SDK `useChat` + project persistence

**Auth** (`src/lib/auth.ts`): JWT stored in httpOnly cookies, passwords hashed with bcrypt. Protected via `src/middleware.ts`. Server Actions in `src/actions/index.ts` handle signUp/signIn/signOut.

### Tools Available to Claude

| Tool | Purpose |
|------|---------|
| `str_replace_editor` | Create or edit files in the virtual filesystem |
| `file_manager` | Rename or delete files |

### Database (Prisma + SQLite)

Always reference `prisma/schema.prisma` to understand the data structure. Database file is at `prisma/dev.db`.

## Code Style

- Use comments sparingly — only comment complex or non-obvious logic

## Conventions

- Import alias `@/` maps to `src/`
- Tailwind CSS only — no inline styles
- shadcn/ui components live in `src/components/ui/` (new-york style, neutral base)
- React components are default exports
- Server Actions for all auth and database operations
- Tests use Vitest + jsdom + React Testing Library
