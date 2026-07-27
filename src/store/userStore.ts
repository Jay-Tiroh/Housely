import { create } from "zustand";

export type UserProfile = {
  id: string;
  email: string;
  username: string;
  avatar?: string;
  fullName?: string;
  dateOfBirth?: string;
  location?: string;
};

type UserStore = {
  user: UserProfile | null;
  isCheckingAuth: boolean;
  setUser: (user: UserProfile | null) => void;
  setIsCheckingAuth: (value: boolean) => void;
};

export const useUserStore = create<UserStore>((set) => ({
  user: null,
  isCheckingAuth: true,
  setUser: (user) => set({ user }),
  setIsCheckingAuth: (value) => set({ isCheckingAuth: value }),
}));
