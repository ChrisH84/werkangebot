import type { Offer, OfferFormValues, OfferStatus } from "./Offer";

export interface OfferStore {
  offers: Offer[];
  addOffer: (values: OfferFormValues) => Offer;
  updateOffer: (id: string, values: OfferFormValues) => void;
  removeOffer: (id: string) => void;
  duplicateOffer: (id: string) => Offer | undefined;
  updateOfferStatus: (id: string, status: OfferStatus) => void;
  getOfferById: (id: string) => Offer | undefined;
  clearOffers: () => void;
  getOffersByTenant: (tenantId: string) => Offer[];
}
