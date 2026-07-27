import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";

type OnboardingState = {
  hasOnboarded: boolean;
  isCheckingOnboarding: boolean;
  checkOnboarding: () => Promise<void>;
  completeOnboarding: () => Promise<void>;
};

const ONBOARDING_KEY = "housely_has_onboarded";

export const useOnboardingStore = create<OnboardingState>((set) => ({
  hasOnboarded: false,
  isCheckingOnboarding: true,

  checkOnboarding: async () => {
    try {
      const value = await AsyncStorage.getItem(ONBOARDING_KEY);
      set({ hasOnboarded: value === "true", isCheckingOnboarding: false });
    } catch {
      set({ hasOnboarded: false, isCheckingOnboarding: false });
    }
  },

  completeOnboarding: async () => {
    await AsyncStorage.setItem(ONBOARDING_KEY, "true");
    set({ hasOnboarded: true });
  },
}));
