import React from "react";
import { useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import * as endpoints from "../../api/endpoints";
import "../../styles/sessions.css";

type FormValues = {
  amount: number;
  currency: string;
  display_message: string;
  display_name?: string;
  author_channel_id?: string;
  message_id?: string;
};

type ManualSuperchatVariables = {
  sessionId: string;
  body: FormValues;
};

export default function ManualSuperchatForm(props: { sessionId: string }) {
  const { sessionId } = props;
  const qc = useQueryClient();

  const { register, handleSubmit, reset, formState } = useForm<FormValues>({
    defaultValues: {
      amount: 0,
      currency: "USD",
      display_message: "",
      display_name: "",
      author_channel_id: "",
      message_id: "",
    },
  });

  const mutation = useMutation<void, Error, ManualSuperchatVariables>({
    mutationFn: ({ sessionId, body }) =>
      endpoints.createManualSuperchat(sessionId, body) as Promise<void>,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["session", sessionId, "totals"] });
      reset();
      alert("Superchat manual enviado con éxito");
    },
    onError: (e) => {
      console.error("Error al enviar superchat manual:", e);
      alert("Error al enviar superchat manual");
    }
  });

  const onSubmit = (data: FormValues) => {
    mutation.mutate({ sessionId, body: data });
  };

  return (
    <form className="manual-superchat-form" onSubmit={handleSubmit(onSubmit)}>
      <h3>Registrar SuperChat manual (pruebas)</h3>
      {/* campos del formulario */}
      <div className="form-actions">
        <button type="submit" disabled={mutation.isPending || formState.isSubmitting}>
          {mutation.isPending ? "Enviando..." : "Enviar SuperChat"}
        </button>
      </div>
    </form>
  );
}
