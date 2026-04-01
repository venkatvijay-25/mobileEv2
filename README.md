# VoltFlow Reserve

VoltFlow Reserve is the darker, more upmarket reimagining of the EV charging app. It is built as a fresh Expo Router app with a new workflow architecture, a premium dark design system, and local persisted state so it feels like a living product before a backend exists.

## Local folder

`C:\Projects\EVChargingMobileApp\mobileEv2`

## Workflow

The app is intentionally organized around a different product journey:

- `Pulse`: command center with the best next action
- `Journey`: route composer with primary and fallback charging lanes
- `Session`: reservation, arrival handoff, and live charging
- `Concierge`: premium support and recovery
- `Garage`: vehicles, wallet, membership, and saved places

Detailed notes live in [docs/workflow.md](C:\Projects\EVChargingMobileApp\mobileEv2\docs\workflow.md).

## Local preview

Live Expo web preview:

```bash
npm run web:local
```

Static preview:

```bash
npm run export:web
npm run preview:web
```

Open:

- `http://localhost:8095`
- `http://127.0.0.1:8095`

## What makes this version different

- Dark-first premium interface
- Fresh workflow designed from the start instead of retrofitting the first app
- Separate persistence state from earlier builds
- Reserve, arrival, recovery, receipt, and wallet flows designed as part of one system

## Next iteration ideas

- Add onboarding and member authentication
- Add richer motion and transitions
- Replace seeded data with a lightweight backend
- Connect the exported web build to Cloudflare Pages
