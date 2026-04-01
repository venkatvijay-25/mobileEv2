# VoltFlow Reserve Workflow

VoltFlow Reserve is now structured around the operating realities of Indian EV consumers, fleet drivers, and swap users while still preserving the darker premium visual system.

## Primary tabs

1. `Pulse`
   Smart onboarding on first launch, then live discovery filtered by vehicle compatibility, queue pressure, reliability, and amenities.
2. `Journey`
   SOC-aware route planning with primary and fallback charging lanes, reserve recommendations, and heavy-duty or swap visibility where relevant.
3. `Session`
   Reservation, arrival, offline or Auto Charge authentication, live telemetry, swap bypass, and session completion.
4. `Concierge`
   Diagnostics, refund assurance, blocked-bay help, and multilingual support entry points.
5. `Garage`
   Smart Garage profiles, language preferences, driver mode, RFID or Auto Charge readiness, fleet telematics, and payments.

## Mobile UX phases

1. Smart onboarding and profile setup
   Users choose language, driver mode, vehicle profile, Auto Charge readiness, and offline charging preferences.
2. Intelligent discovery and trip planning
   Discovery shows only compatible chargers. Journey planning explains the primary lane, fallback lane, reserve logic, and reliability context.
3. Zero-friction arrival and authentication
   Arrival supports Auto Charge, BLE or NFC fallback, QR or RFID access, and reservation verification for poor-connectivity locations.
4. Live monitoring and waiting
   Session exposes SOC, power, spend, estimated completion, remote control readiness, and swap-specific fast turnaround where relevant.
5. Seamless payments and community feedback
   Receipt and wallet flow emphasize exact-amount billing, instant refund coverage, and reliability feedback into the community map.

## Supporting modules

- `wallet`
  UPI AutoPay, cards, corporate billing, dynamic tariffs, idling fees, and refund visibility.
- `charger/[id]`
  Compatibility, access modes, pricing, amenities, offline support, and station confidence.
- `alerts/energy-dip`
  Safer reroute logic if projected SOC or confidence drops.
- `recovery/start-failure`
  Retry lanes, alternate bays, refund protection, and concierge escalation.

## Product intent

- Feel premium without becoming abstract or unrealistic
- Make charger trust, payment certainty, and fallback behavior legible before the user is under stress
- Support both consumer and commercial or fleet use cases inside one coherent design system
