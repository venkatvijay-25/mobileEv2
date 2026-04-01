import { AppState, ChargerSite, DriverMode, RoutePlan, Vehicle, VehicleMode } from '@/src/types/app';

export const vehicles: Vehicle[] = [
  {
    id: 'ev6',
    name: 'Kia EV6 GT Line',
    mode: 'car',
    batteryPercent: 54,
    rangeKm: 338,
    connector: 'CCS2',
    maxChargingKw: 240,
    profileNote: 'Primary touring vehicle',
    autoChargeLinked: true,
    rfidLabel: 'RFID Black 24',
    supportsSwap: false,
  },
  {
    id: 'apex',
    name: 'Ather 450 Apex',
    mode: 'scooter',
    batteryPercent: 46,
    rangeKm: 121,
    connector: 'LECCS',
    maxChargingKw: 7,
    profileNote: 'City sprint profile',
    autoChargeLinked: false,
    rfidLabel: 'RFID Urban 08',
    supportsSwap: true,
  },
  {
    id: 'fleet-e6',
    name: 'BYD e6 Fleet',
    mode: 'fleet',
    batteryPercent: 61,
    rangeKm: 287,
    connector: 'CCS2',
    maxChargingKw: 120,
    profileNote: 'Executive shuttle unit',
    autoChargeLinked: true,
    rfidLabel: 'Fleet Card 17',
    supportsSwap: false,
  },
];

export const sites: ChargerSite[] = [
  {
    id: 'oberoi-lounge',
    name: 'Oberoi Charge Lounge',
    city: 'New Delhi',
    district: 'Aerocity',
    distanceKm: 5.2,
    etaMinutes: 14,
    reliability: 97,
    communityScore: 4.9,
    pricePerKwh: 15.8,
    waitMinutes: 3,
    status: 'Ready',
    connectors: ['CCS2', 'Type 2'],
    powerLabel: '90 kW DC',
    address: 'Asset 5, Aerocity Access Road, New Delhi',
    amenities: ['Quiet lounge', 'Barista counter', 'Valet bay', 'Washrooms'],
    reservable: true,
    lastVerified: '1 min ago',
    conciergeEtaMinutes: 2,
    compatibleModes: ['car', 'fleet'],
    bayLabel: 'Suite Bay 03',
    notes:
      'Highest service confidence tonight. Strong uptime, excellent concierge response, and clean payment success signals.',
    offlineAuthModes: ['BLE', 'NFC'],
    supportsAutoCharge: true,
    supportsQr: true,
    supportsRfid: true,
    dynamicTariffLabel: 'Rs 15.8/kWh evening smart tariff',
    idlingFeeLabel: 'Rs 3/min after 100%',
    heavyDutyReady: true,
  },
  {
    id: 'skyline-house',
    name: 'Skyline House Pods',
    city: 'Gurugram',
    district: 'Golf Course Road',
    distanceKm: 4.4,
    etaMinutes: 12,
    reliability: 93,
    communityScore: 4.7,
    pricePerKwh: 13.4,
    waitMinutes: 2,
    status: 'Ready',
    connectors: ['LECCS', 'Type 2'],
    powerLabel: '30 kW Smart Pods',
    address: 'Skyline House, Sector 54, Gurugram',
    amenities: ['Private booths', 'Fast Wi-Fi', 'Security host', 'Cafe'],
    reservable: true,
    lastVerified: '4 min ago',
    conciergeEtaMinutes: 3,
    compatibleModes: ['scooter', 'car'],
    bayLabel: 'Pod 07',
    notes:
      'Best city stop for short premium dwell times. Community notes highlight spotless bays and painless QR handoff.',
    offlineAuthModes: ['BLE'],
    supportsAutoCharge: false,
    supportsQr: true,
    supportsRfid: true,
    dynamicTariffLabel: 'Rs 13.4/kWh all-day tariff',
    idlingFeeLabel: 'Rs 2/min after full charge',
    heavyDutyReady: false,
  },
  {
    id: 'marina-exchange',
    name: 'Marina Exchange Deck',
    city: 'Noida',
    district: 'Film City',
    distanceKm: 8.1,
    etaMinutes: 20,
    reliability: 91,
    communityScore: 4.5,
    pricePerKwh: 12.6,
    waitMinutes: 5,
    status: 'Tight',
    connectors: ['CCS2', 'Type 2'],
    powerLabel: '60 kW DC',
    address: 'Film City Business Deck, Noida',
    amenities: ['Meeting pods', 'Quick dining', 'Covered parking', 'Canopy'],
    reservable: true,
    lastVerified: '7 min ago',
    conciergeEtaMinutes: 4,
    compatibleModes: ['car', 'fleet'],
    bayLabel: 'Deck Bay 05',
    notes:
      'A strong backup choice with business-friendly dwell quality. Queue can tighten during the evening rush.',
    offlineAuthModes: ['BLE', 'QR'],
    supportsAutoCharge: true,
    supportsQr: true,
    supportsRfid: true,
    dynamicTariffLabel: 'Rs 12.6/kWh with corporate billing support',
    idlingFeeLabel: 'Rs 2/min after grace period',
    heavyDutyReady: true,
  },
  {
    id: 'silk-board-hub',
    name: 'Silk Board Mini Hub',
    city: 'Bengaluru',
    district: 'Silk Board',
    distanceKm: 6.8,
    etaMinutes: 16,
    reliability: 89,
    communityScore: 4.4,
    pricePerKwh: 11.2,
    waitMinutes: 4,
    status: 'Tight',
    connectors: ['LECCS', 'Type 2'],
    powerLabel: '15 kW city chargers',
    address: 'Silk Board Junction Service Lane, Bengaluru',
    amenities: ['Tea stand', 'Washrooms', 'Canopy'],
    reservable: true,
    lastVerified: '6 min ago',
    conciergeEtaMinutes: 4,
    compatibleModes: ['scooter', 'car'],
    bayLabel: 'Mini Bay 04',
    notes:
      'Useful as a scooter and city-EV backup stop when swap inventory tightens or a rider wants a plug-based top-up.',
    offlineAuthModes: ['BLE', 'QR'],
    supportsAutoCharge: false,
    supportsQr: true,
    supportsRfid: true,
    dynamicTariffLabel: 'Rs 11.2/kWh commuter tariff',
    idlingFeeLabel: 'Rs 1/min after full charge',
    heavyDutyReady: false,
  },
  {
    id: 'pitstop-swap-hub',
    name: 'Pitstop Swap Hub',
    city: 'Bengaluru',
    district: 'Indiranagar',
    distanceKm: 3.1,
    etaMinutes: 9,
    reliability: 95,
    communityScore: 4.8,
    pricePerKwh: 0,
    waitMinutes: 0,
    status: 'Ready',
    connectors: ['Battery Swap', 'LECCS'],
    powerLabel: '2 min swap lane',
    address: '12th Main, Indiranagar, Bengaluru',
    amenities: ['Swap lockers', 'Tea counter', 'Washrooms'],
    reservable: true,
    lastVerified: '2 min ago',
    conciergeEtaMinutes: 2,
    compatibleModes: ['scooter', 'fleet'],
    bayLabel: 'Locker Lane 11',
    notes:
      'Built for commercial 2W and 3W operators. The quickest turnaround in the network with strong locker availability.',
    offlineAuthModes: ['NFC', 'RFID'],
    supportsAutoCharge: false,
    supportsQr: true,
    supportsRfid: true,
    dynamicTariffLabel: 'Swap pass + per-cycle billing',
    idlingFeeLabel: 'No idling fee on swap lane',
    heavyDutyReady: false,
    swapInventoryLabel: '18 batteries at 100%',
    swapTurnaroundMinutes: 2,
  },
  {
    id: 'aria-turnpike',
    name: 'Aria Turnpike Club',
    city: 'Manesar',
    district: 'NH48 Corridor',
    distanceKm: 31.7,
    etaMinutes: 34,
    reliability: 84,
    communityScore: 4.1,
    pricePerKwh: 16.3,
    waitMinutes: 9,
    status: 'Watchlist',
    connectors: ['CCS2'],
    powerLabel: '120 kW DC',
    address: 'NH48 Premium Service Lane, Manesar',
    amenities: ['Lounge deck', 'Chef counter', 'Washrooms'],
    reservable: false,
    lastVerified: '28 min ago',
    conciergeEtaMinutes: 6,
    compatibleModes: ['car', 'fleet'],
    bayLabel: 'Club Bay 01',
    notes:
      'Visually premium but operationally inconsistent this evening. Keep it as a fallback, not the hero choice.',
    offlineAuthModes: ['QR'],
    supportsAutoCharge: false,
    supportsQr: true,
    supportsRfid: false,
    dynamicTariffLabel: 'Rs 16.3/kWh highway premium tariff',
    idlingFeeLabel: 'Rs 4/min after full charge',
    heavyDutyReady: true,
  },
];

const routePlansByMode: Record<VehicleMode, RoutePlan> = {
  car: {
    origin: 'Defence Colony',
    destination: 'Jaipur City Palace',
    currentSoc: 54,
    distanceKm: 282,
    strategy: 'Reserve First',
    primaryStopId: 'oberoi-lounge',
    backupStopId: 'aria-turnpike',
    predictedArrivalSoc: 24,
    stops: [
      {
        siteId: 'oberoi-lounge',
        etaMinutes: 22,
        arrivalSoc: 38,
        laneLabel: 'Primary lane',
        reserveRecommended: true,
      },
      {
        siteId: 'aria-turnpike',
        etaMinutes: 51,
        arrivalSoc: 20,
        laneLabel: 'Fallback lane',
        reserveRecommended: false,
      },
    ],
  },
  scooter: {
    origin: 'Indiranagar 100 Feet Road',
    destination: 'Electronic City Phase 1',
    currentSoc: 46,
    distanceKm: 31,
    strategy: 'Cost Shield',
    primaryStopId: 'pitstop-swap-hub',
    backupStopId: 'silk-board-hub',
    predictedArrivalSoc: 18,
    stops: [
      {
        siteId: 'pitstop-swap-hub',
        etaMinutes: 9,
        arrivalSoc: 29,
        laneLabel: 'Swap lane',
        reserveRecommended: true,
      },
      {
        siteId: 'silk-board-hub',
        etaMinutes: 18,
        arrivalSoc: 21,
        laneLabel: 'Plug backup',
        reserveRecommended: true,
      },
    ],
  },
  fleet: {
    origin: 'BlueLine Depot 7',
    destination: 'IGI Terminal 3',
    currentSoc: 61,
    distanceKm: 74,
    strategy: 'Fast Corridor',
    primaryStopId: 'oberoi-lounge',
    backupStopId: 'marina-exchange',
    predictedArrivalSoc: 34,
    stops: [
      {
        siteId: 'oberoi-lounge',
        etaMinutes: 18,
        arrivalSoc: 46,
        laneLabel: 'Depot priority lane',
        reserveRecommended: true,
      },
      {
        siteId: 'marina-exchange',
        etaMinutes: 29,
        arrivalSoc: 31,
        laneLabel: 'Operational fallback',
        reserveRecommended: true,
      },
    ],
  },
};

function cloneRoutePlan(plan: RoutePlan): RoutePlan {
  return {
    ...plan,
    stops: plan.stops.map((stop) => ({ ...stop })),
  };
}

export function getWorkflowVehicleId(selectedVehicleId: string, driverMode: DriverMode) {
  const selectedVehicle = vehicles.find((vehicle) => vehicle.id === selectedVehicleId) ?? vehicles[0];

  if (driverMode === 'Fleet') {
    return vehicles.find((vehicle) => vehicle.mode === 'fleet')?.id ?? selectedVehicle.id;
  }

  if (selectedVehicle.mode === 'fleet') {
    return vehicles.find((vehicle) => vehicle.mode === 'car')?.id ?? vehicles[0].id;
  }

  return selectedVehicle.id;
}

export function buildRoutePlanForVehicle(vehicle: Vehicle, driverMode: DriverMode) {
  const mode = driverMode === 'Fleet' ? 'fleet' : vehicle.mode;
  return cloneRoutePlan(routePlansByMode[mode]);
}

export function getCompatibleSitesForVehicle(vehicle: Vehicle, driverMode: DriverMode) {
  const mode = driverMode === 'Fleet' ? 'fleet' : vehicle.mode;
  return sites.filter((site) => site.compatibleModes.includes(mode));
}

export function getPreferredSiteForVehicle(vehicle: Vehicle, driverMode: DriverMode, currentSiteId?: string) {
  const compatibleSites = getCompatibleSitesForVehicle(vehicle, driverMode);
  if (currentSiteId && compatibleSites.some((site) => site.id === currentSiteId)) {
    return currentSiteId;
  }

  const routePlan = buildRoutePlanForVehicle(vehicle, driverMode);
  if (compatibleSites.some((site) => site.id === routePlan.primaryStopId)) {
    return routePlan.primaryStopId;
  }

  return compatibleSites[0]?.id ?? sites[0].id;
}

export const initialState: AppState = {
  onboardingComplete: false,
  language: 'English',
  driverMode: 'Consumer',
  membershipTier: 'Reserve Black',
  corporateBillingLabel: 'BlueLine Logistics Master Account',
  accessibilityLabel: 'WCAG high contrast + 48dp touch targets',
  autoChargeEnabled: true,
  offlineModeReady: true,
  pairedRfidLabel: 'RFID Black 24',
  selectedVehicleId: 'ev6',
  selectedSiteId: 'oberoi-lounge',
  routePlan: buildRoutePlanForVehicle(vehicles[0], 'Consumer'),
  reservation: null,
  liveSession: null,
  sessionHistory: [
    {
      id: 'session-complete',
      siteId: 'skyline-house',
      dateLabel: 'Today, 5:10 PM',
      energyKwh: 24.6,
      totalInr: 346.2,
      durationMinutes: 38,
      status: 'Completed',
      invoiceId: 'VR-520181',
    },
    {
      id: 'session-refund',
      siteId: 'aria-turnpike',
      dateLabel: 'Yesterday, 10:15 AM',
      energyKwh: 0,
      totalInr: 189,
      durationMinutes: 3,
      status: 'Refund pending',
      invoiceId: 'VR-520042',
      refundEta: 'Refund ETA 11 min',
    },
    {
      id: 'session-failed',
      siteId: 'marina-exchange',
      dateLabel: 'Mon, 1:08 PM',
      energyKwh: 0,
      totalInr: 0,
      durationMinutes: 1,
      status: 'Failed start',
      invoiceId: 'VR-519990',
    },
  ],
  conciergeTickets: [
    {
      id: 'ticket-refund',
      title: 'Payment assurance follow-up',
      summary: 'Charge authorization cleared, but the charging handshake never completed at Aria Turnpike Club.',
      status: 'In progress',
      etaLabel: 'Specialist in 4 min',
    },
  ],
  paymentMethods: [
    { id: 'upi', label: 'venkat@okaxis', type: 'UPI', preferred: true, autoPayEnabled: true },
    { id: 'amex', label: 'Amex Platinum **** 2406', type: 'Card' },
    { id: 'corp', label: 'BlueLine Logistics Billing', type: 'Corporate' },
  ],
  savedPlaces: [
    { siteId: 'oberoi-lounge', label: 'Preferred premium stop' },
    { siteId: 'skyline-house', label: 'Reliable city top-up' },
    { siteId: 'pitstop-swap-hub', label: 'Fastest swap lane' },
  ],
  fleetVehicles: [
    {
      id: 'fleet-101',
      name: 'Shuttle 101',
      liveSoc: 64,
      nextAssignment: 'Airport arrival run at 7:15 PM',
      telematicsStatus: 'Connected to fleet telematics',
    },
    {
      id: 'fleet-204',
      name: 'Shuttle 204',
      liveSoc: 48,
      nextAssignment: 'Hotel transfer at 6:20 PM',
      telematicsStatus: 'Corporate billing synced',
    },
  ],
  feedbackRating: null,
};
