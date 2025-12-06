import React from "react";
import type { Participant } from "../../hooks/useParticipants";
import "../../styles/participants.css";

export default function ParticipantList(props: {
  participants: Participant[] | undefined;
  isLoading?: boolean;
  onRefresh?: () => void;
}) {
  const { participants, isLoading, onRefresh } = props;

  if (isLoading) {
    return <div className="loading">Cargando participantes...</div>;
  }

  if (!participants || participants.length === 0) {
    return (
      <div className="empty">
        <p>No hay participantes.</p>
        {onRefresh && <button onClick={onRefresh}>Refrescar</button>}
      </div>
    );
  }

  return (
    <div className="participants-list">
      <table>
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Apodos</th>
            <th>Emojis</th>
            <th>Puntos</th>
          </tr>
        </thead>
        <tbody>
          {participants.map((p: any) => (
            <tr key={p._id ?? p.name}>
              <td>{p.name}</td>
              <td>{(p.nicknames || []).join(", ")}</td>
              <td>{(p.emojis || []).join(" ")}</td>
              <td style={{ textAlign: "right" }}>
                {(p.total_points ?? 0).toFixed(2)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
