import React from "react";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import * as endpoints from "../api/endpoints";
import SessionTotals from "../components/sessions/SessionTotals";
import ManualSuperchatForm from "../components/sessions/ManualSuperchatForm";
import "../styles/sessions.css";

export default function SessionDetail() {
  const { sessionId } = useParams<{ sessionId: string }>();
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["session", sessionId, "totals"],
    queryFn: () => endpoints.getSessionTotals(sessionId!),
    enabled: Boolean(sessionId),
    refetchOnWindowFocus: false,
  });

  if (!sessionId) {
    return <div>Error: SessionId invalido</div>;
  }

  if (isLoading) {
    return <div>Cargando datos de la sesion.</div>;
  }

  if (error) {
    return <div>Error cargando sesion: {(error as Error).message}</div>;
  }

  const session = (data as any).session;
  const participants = (data as any).participants as any[];

  return (
    <div className="session-page">
      <SessionTotals session={session} participants={participants} />

      <section className="panel">
        <h3>Registrar superchat manual (TEST)</h3>
        <ManualSuperchatForm sessionId={sessionId} />
      </section>

      <section className="panel">
        <button onClick={() => refetch()}>Refrescar totales</button>
      </section>
    </div>
  );
}
