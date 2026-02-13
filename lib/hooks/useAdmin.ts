"use client";

import { create } from "zustand";
import { loginWithEmail, logout as firebaseLogout, onAuthStateChange } from "@/lib/services/authService";
import type { AuthUser } from "@/lib/services/authService";

interface AdminUser {
  email: string;
  name: string;
  uid: string;
}

interface AdminState {
  isAuthenticated: boolean;
  user: AdminUser | null;
  isLoading: boolean;

  // Actions
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => Promise<void>;
  setUser: (user: AuthUser | null) => void;
  setLoading: (loading: boolean) => void;
}

export const useAdmin = create<AdminState>()((set) => ({
  isAuthenticated: false,
  user: null,
  isLoading: true,

  login: async (email: string, password: string) => {
    try {
      const user = await loginWithEmail(email, password);
      set({
        isAuthenticated: true,
        user: {
          email: user.email || email,
          name: user.displayName || email.split("@")[0],
          uid: user.uid,
        },
      });
      return true;
    } catch {
      return false;
    }
  },

  logout: async () => {
    try {
      await firebaseLogout();
    } catch (error) {
      console.error("Logout error:", error);
    }
    set({
      isAuthenticated: false,
      user: null,
    });
  },

  setUser: (authUser: AuthUser | null) => {
    if (authUser) {
      set({
        isAuthenticated: true,
        user: {
          email: authUser.email || "",
          name: authUser.displayName || authUser.email?.split("@")[0] || "Admin",
          uid: authUser.uid,
        },
        isLoading: false,
      });
    } else {
      set({
        isAuthenticated: false,
        user: null,
        isLoading: false,
      });
    }
  },

  setLoading: (loading: boolean) => set({ isLoading: loading }),
}));

// Initialize Firebase auth listener (call once in layout)
export function initAuthListener() {
  const { setUser } = useAdmin.getState();
  return onAuthStateChange(setUser);
}

// Hook to check if admin is authenticated
export function useIsAdminAuthenticated(): boolean {
  return useAdmin((state) => state.isAuthenticated);
}

// Hook to get admin user
export function useAdminUser(): AdminUser | null {
  return useAdmin((state) => state.user);
}