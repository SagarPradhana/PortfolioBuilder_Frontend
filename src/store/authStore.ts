import { create } from "zustand";
import { persist } from "zustand/middleware";
import { loginRequest, meRequest, signupRequest } from "../services/auth";
import { AuthResponse, User } from "../types/auth";

interface AuthState {
  token: string | null;
  user: User | null;
  loading: boolean;
  hydrated: boolean;
  setHydrated: () => void;
  applyAuth: (payload: AuthResponse) => void;
  login: (payload: { email: string; password: string }) => Promise<void>;
  signup: (payload: { name: string; email: string; password: string }) => Promise<void>;
  bootstrap: () => Promise<void>;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      token: null,
      user: null,
      loading: false,
      hydrated: false,
      setHydrated: () => set({ hydrated: true }),
      applyAuth: ({ token, user }) => set({ token, user }),
      login: async (payload) => {
        set({ loading: true });
        try {
          const data = await loginRequest(payload);
          set({ token: data.token, user: data.user });
        } finally {
          set({ loading: false });
        }
      },
      signup: async (payload) => {
        set({ loading: true });
        try {
          const data = await signupRequest(payload);
          set({ token: data.token, user: data.user });
        } finally {
          set({ loading: false });
        }
      },
      bootstrap: async () => {
        if (!get().token) {
          set({ hydrated: true });
          return;
        }

        set({ loading: true });
        try {
          const user = await meRequest();
          set({ user, hydrated: true });
        } catch (error) {
          set({ token: null, user: null, hydrated: true });
        } finally {
          set({ loading: false });
        }
      },
      logout: () => set({ token: null, user: null })
    }),
    {
      name: "portfolio-builder-auth",
      partialize: (state) => ({ token: state.token, user: state.user }),
      onRehydrateStorage: () => (state) => state?.setHydrated()
    }
  )
);

