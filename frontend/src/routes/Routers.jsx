import { Route, Routes } from "react-router-dom";

import Home from "../pages/Home";
import Dashboard from "../pages/Dashboard";
import Recompensas from "../pages/Recompensas";
import Ranking from "../pages/Ranking";
import LogIn from "../pages/LogIn";
import SignUp from "../pages/SignUp";
import ProtectedRoute from "../components/ProtectedRoute";

// 🔓 Home y Dashboard: públicas (modo demo si no hay sesión)
// 🔒 Recompensas y Ranking: decide si quieres protegerlas; aquí las dejo públicas para demo.
// Si quieres que alguna requiera sesión, envuélvela con <ProtectedRoute>.

export default function Routers() {
  return (
    <Routes>
      {/* públicas de auth */}
      <Route path="/login" element={<LogIn />} />
      <Route path="/signup" element={<SignUp />} />

      {/* públicas (demo ↔ real dentro del componente) */}
      <Route path="/" element={<Home />} />
      <Route path="/dashboard" element={<Dashboard />} />

      {/* otras secciones: públicas por ahora */}
      <Route path="/recompensas" element={<Recompensas />} />
      <Route path="/ranking" element={<Ranking />} />

      {/* ejemplo de una privada real (si la llegas a tener) */}
      {/* <Route
        path="/perfil"
        element={
          <ProtectedRoute>
            <Perfil />
          </ProtectedRoute>
        }
      /> */}

      {/* 404 */}
      <Route path="*" element={<div style={{ padding: 16 }}>404</div>} />
    </Routes>
  );
}