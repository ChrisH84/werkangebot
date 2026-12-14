import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Offer, OfferFormValues } from "@/types";
import type { OfferStore } from "@/types/offerStore";
import { generateOfferNumber } from "@/lib/offerNumber";
import { useTenantStore } from "./tenantStore";

function normalizeValues(values: OfferFormValues, offers: Offer[]) {
  return {
    ...values,
    offerNumber: values.offerNumber.trim() || generateOfferNumber(offers),
    title: values.title.trim(),
    customerName: values.customerName.trim(),
    notes: values.notes.trim(),
    positions: values.positions.map((position) => ({
      ...position,
      id: position.id || crypto.randomUUID(),
      title: position.title.trim(),
      description: position.description.trim(),
      quantity: Number(position.quantity),
      unitPrice: Number(position.unitPrice),
    })),
  };
}

export const useOfferStore = create<OfferStore>()(
  persist(
    (set, get) => ({
      offers: [],

      addOffer: (values) => {
        const now = new Date().toISOString();
        const tenantId = useTenantStore.getState().currentTenantId ?? "tenant-default";
        const offer: Offer = {
          id: crypto.randomUUID(),
          tenantId,
          ...normalizeValues(values, get().offers),
          createdAt: now,
          updatedAt: now,
        };

        set((state) => ({ offers: [offer, ...state.offers] }));
        return offer;
      },

      updateOffer: (id, values) => {
        set((state) => ({
          offers: state.offers.map((offer) =>
            offer.id === id
              ? {
                ...offer,
                ...normalizeValues(values, state.offers),
                updatedAt: new Date().toISOString(),
              }
              : offer,
          ),
        }));
      },

      removeOffer: (id) => {
        set((state) => ({
          offers: state.offers.filter((offer) => offer.id !== id),
        }));
      },

      duplicateOffer: (id) => {
        const source = get().offers.find((offer) => offer.id === id);
        if (!source) return undefined;

        const now = new Date().toISOString();
        const copy: Offer = {
          ...source,
          id: crypto.randomUUID(),
          offerNumber: generateOfferNumber(get().offers),
          title: `${source.title} (Kopie)`,
          status: "Entwurf",
          positions: source.positions.map((position) => ({
            ...position,
            id: crypto.randomUUID(),
          })),
          createdAt: now,
          updatedAt: now,
        };

        set((state) => ({ offers: [copy, ...state.offers] }));
        return copy;
      },

      updateOfferStatus: (id, status) => {
        set((state) => ({
          offers: state.offers.map((offer) =>
            offer.id === id
              ? { ...offer, status, updatedAt: new Date().toISOString() }
              : offer,
          ),
        }));
      },

      getOfferById: (id) => get().offers.find((offer) => offer.id === id),
      clearOffers: () => set({ offers: [] }),
      getOffersByTenant: (tenantId) => get().offers.filter((offer) => offer.tenantId === tenantId),
    }),
    {
      name: "offer-assistant-offers",
      version: 1,
      partialize: (state) => ({ offers: state.offers }),
    },
  ),
);
