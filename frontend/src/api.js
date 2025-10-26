// src/api.js
const API = "http://localhost:3000"; // ← sin .env

export const setToken = t => localStorage.setItem("token", t);
export const getToken = () => localStorage.getItem("token");

async function handle(res){
  const text = await res.text(); let body={};
  try { body = text ? JSON.parse(text) : {}; } catch {}
  if (!res.ok) throw new Error(body?.error || `${res.status} ${res.statusText}`);
  return body;
}

export async function login(email, password){
  const res = await fetch(`${API}/auth/login`, {
    method:"POST", headers:{ "Content-Type":"application/json" },
    body: JSON.stringify({ email, password })
  });
  return handle(res);
}
export async function signup(email, password, name){
  const res = await fetch(`${API}/auth/signup`, {
    method:"POST", headers:{ "Content-Type":"application/json" },
    body: JSON.stringify({ email, password, name })
  });
  return handle(res);
}
export async function getScore(){
  const res = await fetch(`${API}/score`, { headers:{ Authorization:"Bearer "+getToken() }});
  return handle(res);
}
export async function getDashboard(){
  const res = await fetch(`${API}/dashboard`, { headers:{ Authorization:"Bearer "+getToken() }});
  return handle(res);
}