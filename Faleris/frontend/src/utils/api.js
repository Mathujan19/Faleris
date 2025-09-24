export const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000';

export async function sendContact(form) {
  const res = await fetch(${API_BASE}/api/contact, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(form)
  });
  return res.json();
}