import { apiRequest } from "./api";

export const register = (payload) =>
  apiRequest({
    type: "auth",
    action: "register",
    method: "POST",
    data: payload,
  });

export const login = (payload) =>
  apiRequest({
    type: "auth",
    action: "login",
    method: "POST",
    data: payload,
  });

export const logout = () =>
  apiRequest({
    type: "auth",
    action: "logout",
    method: "POST",
  });

export const fetchProfile = () =>
  apiRequest({
    type: "auth",
    action: "profile",
    method: "GET",
  });

export const requestPasswordReset = (email) =>
  apiRequest({
    type: "auth",
    action: "password_reset_request",
    method: "POST",
    data: { email },
  });

export const verifyPasswordCode = (sessionId, code) =>
  apiRequest({
    type: "auth",
    action: "password_reset_verify",
    method: "POST",
    data: { sessionId, code },
  });

export const confirmPassword = (sessionId, newPassword) =>
  apiRequest({
    type: "auth",
    action: "password_reset_confirm",
    method: "POST",
    data: { sessionId, newPassword },
  });

