export type VehicleMode = 'scooter' | 'car' | 'fleet';

export type Vehicle = {
  id: string;
  name: string;
  mode: VehicleMode;
  batteryPercent: number;
  rangeKm: number;
  connector: string;
  profileNote: string;
};

export type SiteStatus = 'Ready' | 'Tight' | 'Watchlist';

export type ChargerSite = {
  id: string;
  name: string;
  city: string;
  district: string;
  distanceKm: number;
  etaMinutes: number;
  reliability: number;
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
  type: 'UPI' | 'Card';
  preferred?: boolean;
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
};

export type AppState = {
  membershipTier: string;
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
