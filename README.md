# Caida
Venezuelan card game

## Setup

Install dependencies in both applications:

```powershell
Set-Location .\backend
npm.cmd install
Set-Location ..\frontend
npm.cmd install
Set-Location ..
```

Create the database using [backend/db/squema.sql](backend/db/squema.sql). **This script drops and recreates the `caida` database**, so do not run it where existing data must be preserved.

Create `backend/.env` with the database credentials and a secret used to sign JWTs:

```
DB_HOST="localhost"
DB_PORT="3306"
DB_USER="user"
DB_PASSWORD="your-password"
DB_NAME="caida"
JWT_KEY="use-a-long-random-secret"
```

## Build

Build the shared DTOs first. Backend and browser TypeScript both import the generated files from `shared/dist`:

```powershell
npm.cmd --prefix .\backend run build:shared
Set-Location .\backend
npm.cmd run build
Set-Location ..\frontend
npm.cmd run build
Set-Location ..
```

Rebuild `shared` after changing DTOs, before building either application.

## Development

Before starting the servers, open PowerShell at the repository root and run this command once:

```powershell
npm.cmd --prefix .\backend run build:shared
```

This script uses the backend's installed TypeScript compiler to compile DTO sources from `shared/DTO` into `shared/dist`. Both apps import those generated files, so do this before starting them and repeat it whenever a DTO changes.

Then, open two separate PowerShell terminals at the repository root and start one app in each:

Backend:

```powershell
Set-Location .\backend
npm.cmd run serve
```

Frontend:

```powershell
Set-Location .\frontend
npm.cmd run serve
```

The frontend `serve` script compiles `public/ts` into `public/js` once at startup, then starts the web server. If you edit browser TypeScript while it is running, recompile it from the frontend terminal:

```powershell
npm.cmd run build
```

Then refresh the browser. Backend TypeScript changes are restarted by `nodemon`. If you change a DTO in `shared/DTO`, run `npm.cmd --prefix .\backend run build:shared` from the repository root, rebuild the frontend browser code, and restart the backend so both apps use the updated types.

The frontend is served on `http://localhost:3000`; it calls the backend on `http://localhost:3001`.

For production, build both apps as described above, then run `npm.cmd run start` from `backend` and `frontend` in separate terminals.
