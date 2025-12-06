import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import * as endpoints from "../../api/endpoints";
import "../../styles/sessions.css";

type FormData = { youtube_url: string };

// define el tipo exacto esperado del retorno
type StartSessionResponse = {
  session_id: string;
  youtube_video_id: string;
};

export default function StartSessionForm() {
  const [url, setUrl] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const mutation = useMutation<StartSessionResponse, Error, FormData>({
    mutationFn: (body) => endpoints.startSession(body as any) as Promise<StartSessionResponse>,
    onError: (e) => {
      console.error("Error al iniciar sesión:", e);
      setError(e.message ?? String(e));
    },
    onSuccess: (data) => {
      navigate(`/sessions/${data.session_id}`);
    }
  });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const trimmed = url.trim();
    if (!trimmed) {
      setError("La URL no puede estar vacía");
      return;
    }
    mutation.mutate({ youtube_url: trimmed });
  }

  return (
    <form className="start-session-form" onSubmit={handleSubmit}>
      <h2>Iniciar seguimiento del live</h2>
      <div className="form-row">
        <label>URL del video / live de YouTube</label>
        <input
          type="text"
          value={url}
          placeholder="https://www.youtube.com/watch?v=VIDEO_ID"
          onChange={(e) => setUrl(e.target.value)}
          required
        />
      </div>
      <div className="form-actions">
        <button type="submit" disabled={mutation.isPending /* en lugar de isLoading */}>
          {mutation.isPending ? "Iniciando..." : "Iniciar la sesión"}
        </button>
      </div>
      {error && <div className="error">{error}</div>}
    </form>
  );
}
