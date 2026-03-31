// store/auth.ts
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { decodeJWT, getUserIdFromToken } from "../utils/jwt"

interface AuthState {
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  userId: number | null;
  userEmail: string | null;
  userRole: string | null;
  login: (tokens: { accessToken: string; refreshToken: string }) => void;
  logout: () => void;
  refreshAccessToken: (newAccessToken: string) => void;
  getUserId: () => number | null;
  getUserInfo: () => {
    userId: number | null;
    email: string | null;
    role: string | null;
  };
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      accessToken: null,
      refreshToken: null,
      isAuthenticated: false,
      userId: null,
      userEmail: null,
      userRole: null,
      login: (tokens) => {
        const decoded = decodeJWT(tokens.accessToken);
        const userId = getUserIdFromToken(tokens.accessToken);

        set({
          accessToken: tokens.accessToken,
          refreshToken: tokens.refreshToken,
          isAuthenticated: true,
          userId: userId,
          userEmail: decoded?.email || null,
          userRole: decoded?.role || null,
        });
      },
      logout: () => {
        set({
          accessToken: null,
          refreshToken: null,
          isAuthenticated: false,
          userId: null,
          userEmail: null,
          userRole: null,
        });
      },
      refreshAccessToken: (newAccessToken) => {
        const decoded = decodeJWT(newAccessToken);
        const userId = getUserIdFromToken(newAccessToken);

        set({
          accessToken: newAccessToken,
          isAuthenticated: !!newAccessToken,
          userId: userId,
          userEmail: decoded?.email || null,
          userRole: decoded?.role || null,
        });
      },
      getUserId: () => {
        const state = get();
        if (state.accessToken && !state.userId) {
          const userId = getUserIdFromToken(state.accessToken);
          if (userId) {
            set({ userId });
            return userId;
          }
        }
        return state.userId;
      },
      getUserInfo: () => {
        const state = get();
        return {
          userId: state.userId,
          email: state.userEmail,
          role: state.userRole,
        };
      },
    }),
    {
      name: "auth-storage",
      partialize: (state) => ({
        accessToken: state.accessToken,
        refreshToken: state.refreshToken,
        isAuthenticated: state.isAuthenticated,
        userId: state.userId,
        userEmail: state.userEmail,
        userRole: state.userRole,
      }),
    }
  )
);
