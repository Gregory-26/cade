"use client";

import { useCallback, useEffect, useState } from "react";
import { TrackingError, trackShipment, type Shipment, type TrackingErrorKind } from "@/lib/tracking";

export type TrackingState =
  | { phase: "idle" }
  | { phase: "loading" }
  | { phase: "success"; shipment: Shipment }
  | { phase: "error"; kind: TrackingErrorKind };

/** Consulta o código sempre que ele muda e cancela a consulta anterior. */
export function useTracking(code: string | null) {
  const [state, setState] = useState<TrackingState>({ phase: code ? "loading" : "idle" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!code) {
      setState({ phase: "idle" });
      return;
    }
    const controller = new AbortController();
    setState({ phase: "loading" });
    trackShipment(code, controller.signal)
      .then((shipment) => {
        if (!controller.signal.aborted) setState({ phase: "success", shipment });
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        setState({
          phase: "error",
          kind: error instanceof TrackingError ? error.kind : "unavailable",
        });
      });
    return () => controller.abort();
  }, [code, attempt]);

  const retry = useCallback(() => setAttempt((value) => value + 1), []);
  return { state, retry };
}
