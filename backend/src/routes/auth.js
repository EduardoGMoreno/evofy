import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

const r = Router();

function ok(res, data) { return res.status(200).json(data); }
function fail(res, code, msg) { return res.status(code).json({ error: msg }); }

r.post("/signup", async (req, res) => {
  try {
    const { email, password, name } = req.body || {};
    console.log("[/auth/signup] body:", req.body);

    if (!email || !password) return fail(res, 400, "missing_fields");

    const exists = await User.findOne({ email: email.toLowerCase().trim() });
    if (exists) return fail(res, 409, "email_in_use");

    const hash = await bcrypt.hash(password, 10);
    const user = await User.create({ email: email.toLowerCase().trim(), hash, name });

    const token = jwt.sign({ sub: user.id }, process.env.JWT_SECRET, { expiresIn: "7d" });
    console.log("[/auth/signup] OK user:", user.id);
    return ok(res, {
      token,
      user: { id: user.id, email: user.email, name: user.name, colony: user.colony, baselines: user.baselines }
    });
  } catch (e) {
    // Índice duplicado (correo repetido) u otros
    if (e?.code === 11000) return fail(res, 409, "email_in_use");
    console.error("[/auth/signup] ERROR:", e);
    return fail(res, 500, "signup_failed");
  }
});

r.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body || {};
    console.log("[/auth/login] body:", req.body);

    if (!email || !password) return fail(res, 400, "missing_fields");

    const user = await User.findOne({ email: email.toLowerCase().trim() });
    if (!user) return fail(res, 401, "invalid_credentials");

    const okPass = await bcrypt.compare(password, user.hash);
    if (!okPass) return fail(res, 401, "invalid_credentials");

    const token = jwt.sign({ sub: user.id }, process.env.JWT_SECRET, { expiresIn: "7d" });
    console.log("[/auth/login] OK user:", user.id);
    return ok(res, {
      token,
      user: { id: user.id, email: user.email, name: user.name, colony: user.colony, baselines: user.baselines }
    });
  } catch (e) {
    console.error("[/auth/login] ERROR:", e);
    return fail(res, 500, "login_failed");
  }
});

// Ruta de prueba opcional para sembrar un usuario demo (bórrala en prod)
r.post("/seed", async (_req, res) => {
  const email = "demo@evofy.com";
  const exists = await User.findOne({ email });
  if (!exists) {
    const hash = await bcrypt.hash("123456", 10);
    const u = await User.create({ email, hash, name: "Demo" });
    console.log("[/auth/seed] creado:", u.id);
  }
  return res.json({ ok: true });
});

export default r;