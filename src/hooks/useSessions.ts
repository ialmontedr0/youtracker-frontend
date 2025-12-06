// src/hooks/useSessions.ts
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import * as endpoints from "../api/endpoints";
import type { components, paths } from "../api/openapi-types";

export type StartSessionInput = paths["/api/sessions/start"]["post"]["requestBody"]["content"]["application/json"];
export type StartSessionResponse = components["schemas"] | { [key: string]: unknown };

export function useStartSession() {
  const qc = useQueryClient();
  return useMutation<StartSessionResponse, unknown, StartSessionInput>({
    mutationFn: (body) => endpoints.startSession(body),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["sessions"] });
    }
  });
}

export function useStopSession() {
  const qc = useQueryClient();
  return useMutation<
    unknown,
    unknown,
    { sessionId: string }
  >({
    mutationFn: ({ sessionId }) => endpoints.stopSession(sessionId),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["sessions"] });
    }
  });
}

export function useSessionTotals(sessionId: string) {
  return useQuery<any, Error>({
    queryKey: ["session", sessionId, "totals"],
    queryFn: () => endpoints.getSessionTotals(sessionId),
    staleTime: 1000 * 60, // 1 minuto
    refetchOnWindowFocus: false,
  });
}

export function useDistributeUnmatched() {
  const qc = useQueryClient();
  return useMutation<any, unknown, { sessionId: string }>({
    mutationFn: ({ sessionId }) => endpoints.distributeUnmatched(sessionId),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["session"] });
    }
  });
}
