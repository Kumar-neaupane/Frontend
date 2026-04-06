import api from "./axios";
import type { AuthPayload, AuthResponse } from "@/types/auth";

export const registerUser = (data: AuthPayload) => {
  return api.post<AuthResponse>("/auth/register", data);
};

export const loginUser = (data: AuthPayload) => {
  return api.post<AuthResponse>("/auth/login", data);
};
