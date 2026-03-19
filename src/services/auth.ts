import { AuthResponse, User } from "../types/auth";
import api from "./api";

export const signupRequest = async (payload: {
  name: string;
  email: string;
  password: string;
}) => {
  const { data } = await api.post<AuthResponse>("/auth/signup", payload);
  return data;
};

export const loginRequest = async (payload: { email: string; password: string }) => {
  const { data } = await api.post<AuthResponse>("/auth/login", payload);
  return data;
};

export const meRequest = async () => {
  const { data } = await api.get<{ user: User }>("/auth/me");
  return data.user;
};

