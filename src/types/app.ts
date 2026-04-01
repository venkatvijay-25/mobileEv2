export type VehicleMode = 'scooter' | 'car' | 'fleet';
export type DriverMode = 'Consumer' | 'Fleet';
export type AppLanguage = 'English' | 'Hindi' | 'Tamil' | 'Kannada';
export type SiteStatus = 'Ready' | 'Tight' | 'Watchlist';

export type Vehicle = {
  id: string;
  name: string;
  mode: VehicleMode;
  batteryPercent: number;
  rangeKm: number;
  connector: string;
  maxChargingKw: number;
  profileNote: string;
  autoChargeLinked: boolean;
  rfidLabel?: string;
  supportsSwap: boolean;
};

export type ChargerSite = {
  id: string;
  name: string;
  city: string;
  district: string;
  distanceKm: number;
  etaMinutes: number;
  reliability: number;
  communityScore: number;
  pricePerKwh: number;
  waitMinutes: number;
  status: SiteStatus;
  connectors: string[];
  powerLabel: string;
  address: string;
  amenities: string[];
  reservable: boolean;
  lastVerified: string;
  conciergeEtaMinutes: number;
  compatibleModes: VehicleMode[];
  bayLabel: string;
  notes: string;
  offlineAuthModes: string[];
  supportsAutoCharge: boolean;
  supportsQr: boolean;
  supportsRfid: boolean;
  dynamicTariffLabel: string;
  idlingFeeLabel: string;
  heavyDutyReady: boolean;
  swapInventoryLabel?: string;
  swapTurnaroundMinutes?: number;
};

export type RouteStop = {
  siteId: string;
  etaMinutes: number;
  arrivalSoc: number;
  laneLabel: string;
  reserveRecommended: boolean;
};

export type RoutePlan = {
  origin: string;
  destination: string;
  currentSoc: number;
  distanceKm: number;
  strategy: 'Reserve First' | 'Fast Corridor' | 'Cost Shield';
  primaryStopId: string;
  backupStopId: string;
  predictedArrivalSoc: number;
  stops: RouteStop[];
};

export type Reservation = {
  id: string;
  siteId: string;
  bayLabel: string;
  windowLabel: string;
  validUntil: string;
  countdownMinutes: number;
  arrivalCode: string;
};

export type LiveSession = {
  siteId: string;
  bayLabel: string;
  elapsedMinutes: number;
  socStart: number;
  socNow: number;
  targetSoc: number;
  powerKw: number;
  costInr: number;
  progress: number;
  estimatedCompletionLabel: string;
  offlineAuthorized: boolean;
  remoteControlReady: boolean;
};

export type SessionRecordStatus = 'Completed' | 'Refund pending' | 'Failed start';

export type SessionRecord = {
  id: string;
  siteId: string;
  dateLabel: string;
  energyKwh: number;
  totalInr: number;
  durationMinutes: number;
  status: SessionRecordStatus;
  invoiceId: string;
  refundEta?: string;
};

export type ConciergeTicketStatus = 'Open' | 'In progress' | 'Resolved';

export type ConciergeTicket = {
  id: string;
  title: string;
  summary: string;
  status: ConciergeTicketStatus;
  etaLabel: string;
};

export type PaymentMethod = {
  id: string;
  label: string;
  type: 'UPI' | 'Card' | 'Corporate';
  preferred?: boolean;
  autoPayEnabled?: boolean;
};

export type SavedPlace = {
  siteId: string;
  label: string;
};

export type FleetVehicle = {
  id: string;
  name: string;
  liveSoc: number;
  nextAssignment: string;
  telematicsStatus: string;
};

export type AppState = {
  onboardingComplete: boolean;
  language: AppLanguage;
  driverMode: DriverMode;
  membershipTier: string;
  corporateBillingLabel: string;
  accessibilityLabel: string;
  autoChargeEnabled: boolean;
  offlineModeReady: boolean;
  pairedRfidLabel: string;
  selectedVehicleId: string;
  selectedSiteId: string;
  routePlan: RoutePlan;
  reservation: Reservation | null;
  liveSession: LiveSession | null;
  sessionHistory: SessionRecord[];
  conciergeTickets: ConciergeTicket[];
  paymentMethods: PaymentMethod[];
  savedPlaces: SavedPlace[];
  fleetVehicles: FleetVehicle[];
  feedbackRating: number | null;
};
