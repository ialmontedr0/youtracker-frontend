// src/hooks/useParticipants.ts
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import * as endpoints from "../api/endpoints";
import type { components, paths } from "../api/openapi-types";

// Tipo para un participante (salida)
export type Participant = components["schemas"]["ParticipantOut"];

export type createParticipantInput = {
  name: string;
  nicknames?: string[];
  emojis?: string[];
}

// Hook para listar participantes
export function useParticipants(params?: { limit?: number; skip?: number }) {
  const limit = params?.limit ?? 100;
  const skip = params?.skip ?? 0;

  return useQuery<Participant[], Error>({
    queryKey: ["participants", { limit, skip }],
    queryFn: () => endpoints.listParticipants(limit, skip),
    staleTime: 1000 * 60 * 5, // 5 minutos
  });
}

// Hook para crear participante
export function useCreateParticipant() {
  const qc = useQueryClient();
  return useMutation<
    { _id: string },
    unknown,
    createParticipantInput
  >({
    mutationFn: (body) => endpoints.createParticipant(body),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["participants"] });
    }
  });
}
