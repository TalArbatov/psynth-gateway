# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Build & Run

```bash
npm run build      # Compile TypeScript (src/ → dist/)
npm run dev        # Dev mode: tsc --watch + nodemon on dist/
npm start          # Run compiled server from dist/web-server/
```

Requires PostgreSQL running locally (default: `localhost:5432`, db `psynth`, user/pass `postgres`). Override via env vars `POSTGRESQL_HOST`, `POSTGRESQL_PORT`, `POSTGRESQL_USER`, `POSTGRESQL_DATABASE`, `POSTGRESQL_PASSWORD`.

No test framework is configured.

## Architecture

**Gateway server** for a web synthesizer app. Handles session management (PostgreSQL) and real-time WebSocket broadcasting for cross-client sync. Also serves the client static files.

### Clean Architecture Layers

```
src/
├── app/                    # Domain layer (no framework deps)
│   ├── entities/           # SessionEntity (id, name, createdAt)
│   ├── errors/             # DomainError base → SessionNotFoundError
│   ├── ports/              # SessionEntityGateway interface (.d.ts)
│   └── use-cases/          # CreateSessionUseCase, FindSessionUseCase
├── adapters/               # Implements ports
│   └── postgres-gateways/  # SessionPostgresEntityGateway
├── data-persistence/       # PostgresqlDB<T> generic wrapper around pg.Pool
└── web-server/             # Fastify HTTP + WebSocket
    ├── app-profile/        # DI container (AppProfile → LocalAppProfile)
    ├── plugins/            # error-handler, websocket broadcast
    ├── request-handlers/   # Route handlers (thin: parse → use-case → respond)
    └── utils/              # Route constants, error mappers
```

**Dependency flow**: Handler → `req.appProfile.getUseCase()` → UseCase → Gateway (port) → PostgresqlDB → pg.Pool

### Routes

| Method | Path | Description |
|--------|------|-------------|
| GET | `/heartbeat` | Health check (returns `1`) |
| POST | `/session` | Create session (body: `{ name }`) → 201 `{ sessionId }` |
| GET | `/session?name=X` | Find session by name → 200 `{ sessionId }` |
| GET | `/ws` | WebSocket upgrade — broadcasts messages to all other connected clients |
| GET | `/*` | SPA fallback — serves client `index.html` |

### WebSocket Behavior

The `/ws` endpoint is a **stateless broadcast relay**: every JSON message received is forwarded to all other connected clients. No rooms, no session filtering, no echo-back to sender. The client synthesizer uses this for real-time sync of control values, notes, ADSR, filter, and sequencer state.

### Configuration

Uses `config` npm package with `config/default.js`. Environment variables override defaults. Server runs on port 4000. Client dist served from `../client/dist`.

## Key Patterns

- **AppProfile DI**: Abstract class decorated onto `req.appProfile`; provides getter methods for gateways and use cases. `LocalAppProfile` is the concrete implementation.
- **Error hierarchy**: `DomainError` (abstract) → specific errors (e.g., `SessionNotFoundError`). Error handler plugin maps domain errors → `ServerError` → HTTP response with `requestId`.
- **snake_case ↔ camelCase**: Database uses `created_at`; entities use `createdAt`. Gateway mappers handle conversion.
- **Pool singleton**: `Config.getPostgresPool()` uses a `once()` pattern — creates pool on first call, reuses thereafter.
- **TypeScript strict mode** enabled.

## Deployment

```bash
# Build & push Docker image
./scripts/deploy.sh    # docker build --platform=linux/amd64 + push to talarbatov/psynth-gateway
```
