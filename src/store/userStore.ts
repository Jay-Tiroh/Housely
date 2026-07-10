import { Profiles } from "@/types/appwrite";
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
  user: Profiles | null;
  setUser: (user: Profiles | null) => void;
};

export const useUserStore = create<UserStore>((set) => ({
  user: null,
  setUser: (user) => set({ user }),
}));
