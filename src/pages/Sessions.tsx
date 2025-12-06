import { useQuery } from "@tanstack/react-query";
import * as endpoints from "../api/endpoints";
import { useNavigate } from "react-router-dom";

export default function Sessions() {
  const navigate = useNavigate();

  return (
    <div>
      <h3>Sesiones</h3>
    </div>
  );
}
