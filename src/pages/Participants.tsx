import React from "react";
import { useParticipants, useCreateParticipant } from "../hooks/useParticipants";
import ParticipantForm from "../components/participants/ParticipantForm";
import ParticipantList from "../components/participants/ParticipantList";
import "../styles/participants.css";

export default function Participants() {
  const participantsQuery = useParticipants({ limit: 500, skip: 0 });
  const createMutation = useCreateParticipant();

  const onCreate = async (payload: any) => {
    await createMutation.mutateAsync(payload);
  }

  return (
    <div className="participants-page">
      <h2>Participantes</h2>

      <section className="panel">
        <h3>Crear Participante</h3>
        <ParticipantForm onCreate={onCreate} isCreating={createMutation.isPending} />
      </section>

      <section className="panel">
        <h3>Lista</h3>
        {participantsQuery.isError && (
          <div className="error">Error cargando los participantes: {String(participantsQuery.error)}</div>
        )}
        <ParticipantList 
          participants={participantsQuery.data}
          isLoading={participantsQuery.isLoading}
          onRefresh={() => participantsQuery.refetch()}
        />
      </section>
    </div>
  )

}
