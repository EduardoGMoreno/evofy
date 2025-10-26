import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { login, signup, setToken } from "../api";
import "./SignUp.css"; // reutiliza tus estilos existentes

export default function LogIn() {
  const [mode, setMode] = useState("login"); // "login" | "signup"
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");      // solo signup
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  async function onSubmit(e) {
    e.preventDefault();
    if (loading) return; // evita doble submit
    setErr("");

    // Validaciones rápidas en cliente
    const emailNorm = (email || "").toLowerCase().trim();
    if (!emailNorm || !emailNorm.includes("@")) {
      setErr("Ingresa un correo válido."); return;
    }
    if (!password || password.length < 6) {
      setErr("La contraseña debe tener al menos 6 caracteres."); return;
    }
    if (mode === "signup" && !name.trim()) {
      setErr("Ingresa tu nombre."); return;
    }

    setLoading(true);
    try {
      const data = mode === "login"
        ? await login(emailNorm, password)
        : await signup(emailNorm, password, name.trim());

      setToken(data.token);
      localStorage.setItem("me", JSON.stringify(data.user));

      const back = location.state?.from?.pathname || "/";
      navigate(back, { replace: true });
    } catch (e) {
      // Muestra mensaje del backend si existe (error.email_in_use, invalid_credentials, etc.)
      const msg = (typeof e?.message === "string" && e.message) || "";
      if (mode === "login") {
        setErr(msg && msg !== "login_failed" ? msg : "Credenciales inválidas");
      } else {
        setErr(msg && msg !== "signup_failed" ? msg : "El correo ya existe o no se pudo crear la cuenta");
      }
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-wrap">
      <form className="auth-card" onSubmit={onSubmit}>
        <h1>{mode === "login" ? "Iniciar sesión" : "Crear cuenta"}</h1>

        <label>Correo</label>
        <input
          type="email"
          value={email}
          onChange={e=>setEmail(e.target.value)}
          required
          autoComplete="email"
          disabled={loading}
        />

        {mode === "signup" && (
          <>
            <label>Nombre</label>
            <input
              value={name}
              onChange={e=>setName(e.target.value)}
              required
              autoComplete="name"
              disabled={loading}
            />
          </>
        )}

        <label>Contraseña</label>
        <input
          type="password"
          value={password}
          onChange={e=>setPassword(e.target.value)}
          required
          autoComplete={mode === "login" ? "current-password" : "new-password"}
          disabled={loading}
        />

        {err && <div className="auth-error">{err}</div>}

        <button className="btn-primary" disabled={loading}>
          {loading ? "Procesando..." : (mode === "login" ? "Entrar" : "Crear cuenta")}
        </button>

        <button
          type="button"
          className="btn-link"
          onClick={()=> setMode(mode === "login" ? "signup" : "login")}
          disabled={loading}
        >
          {mode==="login" ? "¿No tienes cuenta? Crear cuenta" : "¿Ya tienes cuenta? Inicia sesión"}
        </button>
      </form>
    </div>
  );
}