import { Participant } from "../hooks/useParticipants";
import api from "./client";
import type { paths, components } from "./openapi-types";

// Aliases de tipo para facilidad
type StartSessionBody =
  paths["/api/sessions/start"]["post"]["requestBody"]["content"]["application/json"];
type StartSessionResponse =
  paths["/api/sessions/start"]["post"]["responses"]["200"]["content"]["application/json"];

type StopSessionResponse =
  paths["/api/sessions/{session_id}/stop"]["post"]["responses"]["200"]["content"]["application/json"];

type ListParticipantsResponse = components["schemas"]["ParticipantOut"];
type CreateParticipantBody = components["schemas"]["ParticipantIn"];
type CreateParticipantResponse = { _id: string };

type GetSessionTotalResponse =
  paths["/api/sessions/{session_id}/totals"]["get"]["responses"]["200"]["content"]["application/json"];

type ManualSuperchatBody = components["schemas"]["ManualSuperchatIn"];
type ManualSuperchatResponse =
  paths["/api/sessions/{session_id}/messages/manual"]["post"]["responses"]["200"]["content"]["application/json"];

export async function startSession(
  body: StartSessionBody
): Promise<StartSessionResponse> {
  const resp = await api.post<StartSessionResponse>(
    "/api/sessions/start",
    body
  );
  return resp.data;
}

export async function stopSession(
  sessionId: string
): Promise<StopSessionResponse> {
  const resp = await api.post<StopSessionResponse>(
    `/api/sessions/${sessionId}/stop`
  );
  return resp.data;
}

export async function listParticipants(
  limit = 100,
  skip = 0
): Promise<Participant[]> {
  const resp = await api.get<Participant[]>("/api/participants", {
    params: { limit, skip },
  });
  return resp.data;
}

export async function createParticipant(
  body: CreateParticipantBody
): Promise<CreateParticipantResponse> {
  const resp = await api.post<CreateParticipantResponse>(
    "/api/participants",
    body
  );
  return resp.data;
}

export async function getSessionTotals(
  sessionId: string
): Promise<GetSessionTotalResponse> {
  const resp = await api.get<GetSessionTotalResponse>(
    `/api/sessions/${sessionId}/totals`
  );
  return resp.data;
}

export async function distributeUnmatched(
  sessionId: string
): Promise<{ ok: boolean }> {
  const resp = await api.post<{ ok: boolean }>(
    `/api/sessions/${sessionId}/distribute`
  );
  return resp.data;
}

export async function createManualSuperchat(
  sessionId: string,
  body: ManualSuperchatBody
): Promise<ManualSuperchatResponse> {
  const resp = await api.post<ManualSuperchatResponse>(
    `/api/sessions/${sessionId}/messages/manual`,
    body
  );
  return resp.data;
}
