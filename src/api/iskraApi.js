import { SERVER_URL } from '../constants/config';

export class AuthError extends Error {
  constructor(message = 'Требуется авторизация') {
    super(message);
    this.name = 'AuthError';
  }
}

function authHeaders(token) {
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers.Authorization = `Bearer ${token}`;
  return headers;
}

async function handleResponse(response) {
  if (response.status === 401) throw new AuthError();
  if (!response.ok) {
    let msg = `HTTP ${response.status}`;
    try {
      const data = await response.json();
      if (data?.error) msg = data.error;
    } catch {}
    throw new Error(msg);
  }
  return response.json();
}

export async function apiRegister(login, password) {
  const response = await fetch(`${SERVER_URL}/api/iskra/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ login, password }),
  });
  return handleResponse(response);
}

export async function apiLogin(login, password) {
  const response = await fetch(`${SERVER_URL}/api/iskra/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ login, password }),
  });
  return handleResponse(response);
}

export async function apiMe(token) {
  const response = await fetch(`${SERVER_URL}/api/iskra/auth/me`, {
    method: 'GET',
    headers: authHeaders(token),
  });
  return handleResponse(response);
}

export async function apiDeleteAccount(token) {
  const response = await fetch(`${SERVER_URL}/api/iskra/auth/me`, {
    method: 'DELETE',
    headers: authHeaders(token),
  });
  return handleResponse(response);
}