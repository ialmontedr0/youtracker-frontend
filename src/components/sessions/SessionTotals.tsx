import React from "react";

type Participant = {
    _id: string;
    name: string;
    nicknames: string[];
    emojis: string[];
    total_points: number;
}

type Session = {
    _id: string;
    youtube_video_id: string;
    total_amount_usd: number;
    processed_messages: number;
}

export default function SessionTotals(props: {
    session: Session;
    participants: Participant[]
}) {
    const { session, participants } = props;

    return (
        <div className="session-totals">
            <h2>Totales de la sesion</h2>
            <p><strong>VIDEO ID:</strong> {session.youtube_video_id}</p>
            <p><strong>Total USD recibido:</strong> {session.total_amount_usd.toFixed(2)}</p>
            <p><strong>Mensajes procesados:</strong> {session.processed_messages.toFixed(2)}</p>

            <h3>Tabla de Posiciones</h3>
            <table>
                <thead>
                    <tr>
                        <th>Nombre</th>
                        <th>Puntuacion</th>
                    </tr>
                </thead>
                <tbody>
                    {participants.map((p) => (
                        <tr key={p._id}>
                            <td>{p.name}</td>
                            <td style={{ textAlign: "right" }}>{p.total_points.toFixed(2)}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}