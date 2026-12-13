# Developer Portfolio

A React, TypeScript, and Vite portfolio. Profile, skills, experience, and projects are loaded from the portfolio API; contact messages are sent through the same API.

## Requirements

- Node.js `^20.19.0` or `>=22.12.0` (Vite requirement)
- npm
- A running portfolio API

## Local setup

1. Install dependencies:

   ```sh
   npm install
   ```

2. Copy `src/.env.example` to `src/.env` and set `VITE_API_BASE_URL` to the API origin, without a trailing slash. For example:

   ```env
   VITE_API_BASE_URL=http://localhost:5000
   ```

3. Start the development server:

   ```sh
   npm run dev
   ```

## API contract

The API base URL is combined with these paths:

| Method | Path | Expected response |
| --- | --- | --- |
| GET | `/api/profile` | One profile object |
| GET | `/api/skills` | Array of skills |
| GET | `/api/experience` | Array of experience records |
| GET | `/api/projects` | Array of projects |
| POST | `/api/contact` | A contact response with a `message`; HTTP 204 is also accepted |

The frontend validates API payloads at runtime. See the TypeScript models in `src/models` and parsers in `src/services/responseValidation.ts` for required fields and types.

## Checks

```sh
npm test
npm run lint
npm run build
```

## Deployment

Set `VITE_API_BASE_URL` in the deployment build environment, then run `npm run build`. Vite embeds `VITE_*` variables in client-side assets, so they must contain public configuration only, never secrets. The app expects the API to be reachable from the deployed site.
