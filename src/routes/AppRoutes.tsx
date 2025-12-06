import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";

const HomePage = lazy(() => import("../pages/Home"));
const ParticipantsPage = lazy(() => import("../pages/Participants"));
const SessionDetailPage = lazy(() => import("../pages/SessionDetails"));
const NotFoundPage = lazy(() => import("../pages/NotFound"));

export function AppRoutes() {
  return (
    <Suspense fallback={<div>Cargando...</div>}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/participants" element={<ParticipantsPage />} />
        <Route path="/sessions/:sessionId" element={<SessionDetailPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
}
