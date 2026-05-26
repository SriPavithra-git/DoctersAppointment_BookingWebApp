# MediBook Frontend

React + Vite client for the doctor appointment booking app.

## Local Setup

Install dependencies:

```powershell
npm install
```

Create a local environment file if the backend is not served from the same origin:

```powershell
Copy-Item .env.example .env.local
```

For local Spring Boot development, use:

```text
VITE_API_BASE_URL=http://localhost:8080
```

Run the dev server:

```powershell
npm run dev
```

## Build

```powershell
npm run build
```

The production output is written to `dist`.
