import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, ReactNode, useContext, useEffect, useReducer, useState } from 'react';

import {
  buildRoutePlanForVehicle,
  getPreferredSiteForVehicle,
  getWorkflowVehicleId,
  initialState,
  sites,
  vehicles,
} from '@/src/data/mock';
import {
  AppLanguage,
  AppState,
  ConciergeTicket,
  DriverMode,
  LiveSession,
  Reservation,
  SessionRecord,
} from '@/src/types/app';

const STORAGE_KEY = 'mobile-ev2-reserve-state-v2';

type Action =
  | { type: 'hydrate'; payload: AppState }
  | { type: 'selectVehicle'; payload: string }
  | { type: 'selectSite'; payload: string }
  | {
      type: 'syncWorkflow';
      payload: Pick<AppState, 'selectedVehicleId' | 'selectedSiteId' | 'routePlan'> &
        Partial<Pick<AppState, 'driverMode'>>;
    }
  | { type: 'setLanguage'; payload: AppLanguage }
  | { type: 'setDriverMode'; payload: DriverMode }
  | { type: 'toggleAutoCharge' }
  | { type: 'toggleOfflineReady' }
  | { type: 'completeOnboarding' }
  | { type: 'createReservation'; payload: Reservation }
  | { type: 'clearReservation' }
  | { type: 'startSession'; payload: LiveSession }
  | { type: 'endSession'; payload: SessionRecord }
  | { type: 'feedback'; payload: number }
  | { type: 'concierge'; payload: ConciergeTicket }
  | { type: 'retryFailedPayment'; payload: string };

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'hydrate':
      return action.payload;
    case 'selectVehicle':
      return { ...state, selectedVehicleId: action.payload };
    case 'selectSite':
      return { ...state, selectedSiteId: action.payload };
    case 'syncWorkflow':
      return {
        ...state,
        ...action.payload,
      };
    case 'setLanguage':
      return { ...state, language: action.payload };
    case 'setDriverMode':
      return { ...state, driverMode: action.payload };
    case 'toggleAutoCharge':
      return { ...state, autoChargeEnabled: !state.autoChargeEnabled };
    case 'toggleOfflineReady':
      return { ...state, offlineModeReady: !state.offlineModeReady };
    case 'completeOnboarding':
      return { ...state, onboardingComplete: true };
    case 'createReservation':
      return {
        ...state,
        selectedSiteId: action.payload.siteId,
        reservation: action.payload,
      };
    case 'clearReservation':
      return { ...state, reservation: null };
    case 'startSession':
      return {
        ...state,
        liveSession: action.payload,
        reservation: null,
      };
    case 'endSession':
      return {
        ...state,
        liveSession: null,
        sessionHistory: [action.payload, ...state.sessionHistory],
      };
    case 'feedback':
      return { ...state, feedbackRating: action.payload };
    case 'concierge':
      return {
        ...state,
        conciergeTickets: [action.payload, ...state.conciergeTickets],
      };
    case 'retryFailedPayment':
      return {
        ...state,
        sessionHistory: state.sessionHistory.map((session) =>
          session.id === action.payload
            ? { ...session, status: 'Refund pending', refundEta: 'Refund ETA 6 min' }
            : session
        ),
      };
    default:
      return state;
  }
}

type AppContextValue = {
  hydrated: boolean;
  state: AppState;
  vehicles: typeof vehicles;
  sites: typeof sites;
  selectedVehicle: (typeof vehicles)[number];
  selectedSite: (typeof sites)[number];
  primaryStop: (typeof sites)[number];
  backupStop: (typeof sites)[number];
  actions: {
    selectVehicle: (vehicleId: string) => void;
    selectSite: (siteId: string) => void;
    setLanguage: (language: AppLanguage) => void;
    setDriverMode: (mode: DriverMode) => void;
    toggleAutoCharge: () => void;
    toggleOfflineReady: () => void;
    completeOnboarding: () => void;
    createReservation: (siteId?: string) => void;
    clearReservation: () => void;
    startSession: (bayLabel?: string, offlineAuthorized?: boolean) => void;
    alternateBayStart: () => void;
    finishSession: () => void;
    rateExperience: (rating: number) => void;
    openConciergeTicket: (title: string, summary: string) => void;
    retryFailedPayment: (sessionId: string) => void;
  };
};

const AppContext = createContext<AppContextValue | null>(null);

function buildReservation(siteId: string): Reservation {
  const site = sites.find((item) => item.id === siteId) ?? sites[0];
  return {
    id: `reservation-${site.id}`,
    siteId,
    bayLabel: site.bayLabel,
    windowLabel: '6:30 PM - 6:50 PM',
    validUntil: 'Hold ends at 6:42 PM',
    countdownMinutes: 12,
    arrivalCode: `ARR-${site.id.toUpperCase()}`,
  };
}

function buildLiveSession(siteId: string, bayLabel?: string, offlineAuthorized?: boolean): LiveSession {
  const site = sites.find((item) => item.id === siteId) ?? sites[0];
  return {
    siteId,
    bayLabel: bayLabel ?? site.bayLabel,
    elapsedMinutes: 19,
    socStart: 34,
    socNow: 72,
    targetSoc: 86,
    powerKw: 64,
    costInr: 389.6,
    progress: 0.72,
    estimatedCompletionLabel: '12 min remaining',
    offlineAuthorized: offlineAuthorized ?? false,
    remoteControlReady: true,
  };
}

function routePlansMatch(left: AppState['routePlan'], right: AppState['routePlan']) {
  return JSON.stringify(left) === JSON.stringify(right);
}

function buildCompletedSession(siteId: string, liveSession: LiveSession | null): SessionRecord {
  return {
    id: `session-${Date.now()}`,
    siteId,
    dateLabel: 'Just now',
    energyKwh: 29.4,
    totalInr: liveSession ? Math.max(liveSession.costInr, 512.4) : 512.4,
    durationMinutes: liveSession ? liveSession.elapsedMinutes + 18 : 42,
    status: 'Completed',
    invoiceId: `VR-${Math.floor(100000 + Math.random() * 900000)}`,
  };
}

function buildConciergeTicket(title: string, summary: string): ConciergeTicket {
  return {
    id: `ticket-${Date.now()}`,
    title,
    summary,
    status: 'Open',
    etaLabel: 'Concierge in 2 min',
  };
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [hydrated, setHydrated] = useState(false);

  function buildWorkflowState(vehicleId: string, driverMode: DriverMode, currentSiteId?: string) {
    const nextVehicleId = getWorkflowVehicleId(vehicleId, driverMode);
    const nextVehicle = vehicles.find((vehicle) => vehicle.id === nextVehicleId) ?? vehicles[0];
    const nextRoutePlan = buildRoutePlanForVehicle(nextVehicle, driverMode);
    const nextSiteId = getPreferredSiteForVehicle(nextVehicle, driverMode, currentSiteId);

    return {
      selectedVehicleId: nextVehicleId,
      selectedSiteId: nextSiteId,
      routePlan: nextRoutePlan,
    };
  }

  useEffect(() => {
    let cancelled = false;

    async function hydrateState() {
      try {
        const stored = await AsyncStorage.getItem(STORAGE_KEY);
        if (!cancelled && stored) {
          dispatch({ type: 'hydrate', payload: JSON.parse(stored) as AppState });
        }
      } catch {
        // Keep seeded state if persistence is unavailable.
      } finally {
        if (!cancelled) {
          setHydrated(true);
        }
      }
    }

    hydrateState();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!hydrated) {
      return;
    }

    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state)).catch(() => {
      // Ignore persistence failures in early preview builds.
    });
  }, [hydrated, state]);

  useEffect(() => {
    if (!hydrated) {
      return;
    }

    const workflowState = buildWorkflowState(state.selectedVehicleId, state.driverMode, state.selectedSiteId);
    if (
      workflowState.selectedVehicleId !== state.selectedVehicleId ||
      workflowState.selectedSiteId !== state.selectedSiteId ||
      !routePlansMatch(workflowState.routePlan, state.routePlan)
    ) {
      dispatch({ type: 'syncWorkflow', payload: workflowState });
    }
  }, [hydrated, state.driverMode, state.routePlan, state.selectedSiteId, state.selectedVehicleId]);

  const selectedVehicle = vehicles.find((vehicle) => vehicle.id === state.selectedVehicleId) ?? vehicles[0];
  const selectedSite = sites.find((site) => site.id === state.selectedSiteId) ?? sites[0];
  const primaryStop = sites.find((site) => site.id === state.routePlan.primaryStopId) ?? sites[0];
  const backupStop = sites.find((site) => site.id === state.routePlan.backupStopId) ?? sites[1];

  const value: AppContextValue = {
    hydrated,
    state,
    vehicles,
    sites,
    selectedVehicle,
    selectedSite,
    primaryStop,
    backupStop,
    actions: {
      selectVehicle(vehicleId) {
        dispatch({
          type: 'syncWorkflow',
          payload: buildWorkflowState(vehicleId, state.driverMode, state.selectedSiteId),
        });
      },
      selectSite(siteId) {
        dispatch({ type: 'selectSite', payload: siteId });
      },
      setLanguage(language) {
        dispatch({ type: 'setLanguage', payload: language });
      },
      setDriverMode(mode) {
        dispatch({
          type: 'syncWorkflow',
          payload: {
            ...buildWorkflowState(state.selectedVehicleId, mode, state.selectedSiteId),
            driverMode: mode,
          },
        });
      },
      toggleAutoCharge() {
        dispatch({ type: 'toggleAutoCharge' });
      },
      toggleOfflineReady() {
        dispatch({ type: 'toggleOfflineReady' });
      },
      completeOnboarding() {
        dispatch({ type: 'completeOnboarding' });
      },
      createReservation(siteId) {
        dispatch({
          type: 'createReservation',
          payload: buildReservation(siteId ?? state.selectedSiteId),
        });
      },
      clearReservation() {
        dispatch({ type: 'clearReservation' });
      },
      startSession(bayLabel, offlineAuthorized) {
        dispatch({
          type: 'startSession',
          payload: buildLiveSession(state.selectedSiteId, bayLabel, offlineAuthorized),
        });
      },
      alternateBayStart() {
        dispatch({
          type: 'startSession',
          payload: buildLiveSession(state.selectedSiteId, 'Black Bay 05', true),
        });
      },
      finishSession() {
        dispatch({
          type: 'endSession',
          payload: buildCompletedSession(state.selectedSiteId, state.liveSession),
        });
      },
      rateExperience(rating) {
        dispatch({ type: 'feedback', payload: rating });
      },
      openConciergeTicket(title, summary) {
        dispatch({ type: 'concierge', payload: buildConciergeTicket(title, summary) });
      },
      retryFailedPayment(sessionId) {
        dispatch({ type: 'retryFailedPayment', payload: sessionId });
      },
    },
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppState() {
  const value = useContext(AppContext);
  if (!value) {
    throw new Error('useAppState must be used inside AppProvider.');
  }
  return value;
}
