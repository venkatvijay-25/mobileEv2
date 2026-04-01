# VoltFlow Reserve

VoltFlow Reserve is the darker, more upmarket reimagining of the EV charging app. It is built as a fresh Expo Router app with a premium dark design system, local persisted state, and an India-ready product flow so it feels like a living product before a backend exists.

## Local folder

`C:\Projects\EVChargingMobileApp\mobileEv2`

## Workflow

The app is organized around a practical but premium EV journey:

- `Pulse`: onboarding, compatibility-first discovery, live status map, and best next action
- `Journey`: SOC-aware route planner with reserve and fallback logic
- `Session`: slot hold, arrival auth, live telemetry, and session completion
- `Concierge`: diagnostics, refunds, multilingual help, and escalation
- `Garage`: Smart Garage, payment access, fleet mode, telematics, and saved places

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
- Fresh workflow designed around Indian EV realities instead of retrofitting the first app
- Separate persistence state from earlier builds
- Reserve, arrival, recovery, receipt, and wallet flows designed as part of one system
- Auto Charge, offline charging fallback, swap-friendly lanes, and corporate billing concepts built into the UX

## Next iteration ideas

- Add true multilingual copy and localized content
- Add onboarding animations and richer state transitions
- Add richer motion and transitions
- Replace seeded data with a lightweight backend
- Connect the exported web build to Cloudflare Pages
