// store/bookingDraftStore.ts
import { create } from "zustand";

interface BookingDraftState {
  listingId: string | null;
  startDate: string | null;
  endDate: string | null;
  setDraft: (draft: Partial<BookingDraftState>) => void;
  clearDraft: () => void;
}

export const useBookingDraftStore = create<BookingDraftState>((set) => ({
  listingId: null,
  startDate: null,
  endDate: null,
  setDraft: (draft) => set((state) => ({ ...state, ...draft })),
  clearDraft: () => set({ listingId: null, startDate: null, endDate: null }),
}));
