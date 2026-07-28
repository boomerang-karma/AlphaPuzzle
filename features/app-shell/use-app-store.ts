"use client";

import { useEffect, useState } from "react";
import { PersistedAppState } from "@/core/domain/puzzle";
import {
  defaultAppState,
  loadAppState,
  saveAppState,
} from "@/core/services/storage";

export function useAppStore() {
  const [state, setState] = useState<PersistedAppState>(defaultAppState);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const hydrationTimer = window.setTimeout(() => {
      setState(loadAppState());
      setHydrated(true);
    }, 0);
    return () => window.clearTimeout(hydrationTimer);
  }, []);

  useEffect(() => {
    if (hydrated) saveAppState(state);
  }, [hydrated, state]);

  const updateState = (
    update:
      | Partial<PersistedAppState>
      | ((current: PersistedAppState) => PersistedAppState),
  ) => {
    setState((current) =>
      typeof update === "function"
        ? update(current)
        : { ...current, ...update },
    );
  };

  return { state, updateState, hydrated };
}
