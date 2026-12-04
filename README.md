# Brutige - the web app

The customer-facing and studio web client for **Brutige**, a Nigerian custom-manufacturing
marketplace. A brand writes a brief, a verified maker quotes it, the brand accepts, funds the
order (simulated escrow in the beta), tracks production, and confirms delivery. One brief, one
quote, one order, one escrow, three parties admin included.

This repository is the React/Vite client. The API lives in
[BrutigeBackend](https://github.com/ForXed/BrutigeBackend), and its OpenAPI document (the source
of truth for every request) is `docs/BRUTIGE_openapi_v1_3.yaml` there.

## What is in here

| Area | Where | Notes |
| --- | --- | --- |
| Landing pages and the funnel | `src/LandingPage/` | One `WaitlistForm`, mounted on the landing block and in the makers section |
| Auth (signup, OTP, Google) | `src/Form/`, `src/pages/OAuthCallback.tsx` | HttpOnly cookies, so no token ever reaches JavaScript |
| Platform screens (buyer) | `src/Platform/` | Discovery, briefs, quotes, orders, escrow |
| Studio (maker) | `src/MakerStudio/` | Incoming briefs, quotes, orders, production |
| Admin | `src/Admin/` | Maker queue, disputes, orders, waitlist |
| Services and contracts | `src/services/`, `src/types/` | One HTTP client, typed to the OpenAPI document |
| Chat | `src/Chat/` | Built, behind `VITE_FEATURE_CHAT`, not enabled (the API side is the devs') |

## Running it

You need Node 18+ and the API running (by default `http://localhost:8080`).

```bash
npm install
cp .env.example .env.development     # set VITE_API_URL to the API ORIGIN
npm run dev                          # http://localhost:5173
```

`VITE_API_URL` is the **origin only** (`http://localhost:8080`). The client appends `/api/v1`
itself, so never paste `/api/v1` into it. Google sign-in lives at the origin's root
(`/oauth2/authorization/google`), outside the version prefix.

| Command | What it does |
| --- | --- |
| `npm run dev` | Vite dev server |
| `npm run dev:tunnel` | Dev server for the public tunnel (`https://brutige.name.ng`) |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run verify` | Typecheck **and** production build - what CI runs |
| `npm run build` | Production build into `dist/` |

## Ground rules

- **Types before pixels.** `src/types/` mirrors the OpenAPI schemas; `npm run verify` is the
  gate, and a screen that cannot be typed is a screen that is not ready.
- **No invented data.** Admin, studio and order screens read the API. If an endpoint does not
  exist yet, the screen says so instead of rendering a convincing mock.
- **Honest copy.** Escrow is simulated in the beta, no card is charged, and pricing on the Pro
  modal is indicative. If that changes, the copy changes in the same PR.
- **Accessibility is not a later pass.** Focus states, labels, `aria-live` on async results and
  reduced-motion handling are part of each screen.

## How this was built

The client was moved from a mock-data prototype to the live API in phases: a single HTTP
client with refresh and one error shape, an auth context built on `GET /authentication/me`, the
One Loop screens, the admin surface, and the funnel. Each phase shipped behind a pull request
with a screenshot or a live probe as evidence. Anything the API does not serve yet (chat, a
user list, traffic analytics) is either flagged off or replaced with an explicit "not yet".
