import React from "react";
import { useForm } from "react-hook-form";
import type { createParticipantInput } from "../../hooks/useParticipants";

import "../../styles/participants.css";

type FormValues = {
  name: string;
  nicknames: string; // coma - separated
  emojis: string; // coma - separated
};

export default function ParticipantForm(props: {
  onCreate: (payload: createParticipantInput) => Promise<any>;
  isCreating?: boolean;
}) {
  const { onCreate, isCreating } = props;
  const { register, handleSubmit, reset, formState } = useForm<FormValues>({
    defaultValues: { name: "", nicknames: "", emojis: "" },
  });

  async function onSubmit(values: FormValues) {
    const nicknames = (values.nicknames || "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    const emojis = (values.emojis || "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    const payload: createParticipantInput = {
      name: values.name.trim(),
      nicknames,
      emojis,
    };

    try {
      await onCreate(payload);
      reset();
      window.alert("Participante creado correctamente.");
    } catch (error) {
      console.error("Error creando participante", error);
      window.alert("Error creando el participante. Revisar consola");
    }
  }

  return (
    <form
      className="participant-form"
      onSubmit={handleSubmit(onSubmit)}
      noValidate
    >
      <div className="form-row">
        <label>Nombre</label>
        <input
          {...register("name", { required: true, minLength: 2 })}
          placeholder="Anthony Almonte"
        />
      </div>

      <div className="form-row">
        <label>Apodo (separados por coma)</label>
        <input {...register("nicknames")} placeholder="anthony, tony" />
        <small className="hint">
          Separar por comas: <code>Anthony, tony</code>
        </small>
      </div>

      <div className="form-row">
        <label>Emojis (separados por coma)</label>
        <input {...register("emojis")} placeholder="🔥, ❤️" />
        <small className="hint">
          Separar por comas: <code>🔥, ❤️</code>
        </small>
      </div>

      <div className="form-actions">
        <button type="submit" disabled={isCreating || formState.isSubmitting}>
          {isCreating ? "Creando..." : "Crear Participante"}
        </button>
      </div>
    </form>
  );
}
