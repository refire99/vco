import { simulate } from "./api";
import { mockServer } from "./mockServer";

export const register = (payload) => simulate(() => mockServer.register(payload));

export const login = (payload) =>
  simulate(() => mockServer.login(payload));

export const logout = async () => simulate(async () => ({ ok: true }));

export const fetchProfile = () =>
  simulate(() =>
    mockServer.fetchProfile(localStorage.getItem("voooch_token") ?? undefined),
  );

export const requestPasswordReset = (email) =>
  simulate(() => mockServer.requestPasswordReset(email));

export const verifyPasswordCode = (sessionId, code) =>
  simulate(() => mockServer.verifyPasswordCode(sessionId, code));

export const confirmPassword = (sessionId, newPassword) =>
  simulate(() => mockServer.confirmPassword(sessionId, newPassword));

