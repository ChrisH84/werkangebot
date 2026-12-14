import type { OfferPosition } from "./OfferPosition";

export type OfferStatus =
  | "Entwurf"
  | "Versendet"
  | "Angenommen"
  | "Abgelehnt";

export interface Offer {
  id: string;
  tenantId: string;
  offerNumber: string;
  title: string;
  customerId: string;
  customerName: string;
  status: OfferStatus;
  positions: OfferPosition[];
  taxRate: number;
  notes: string;
  validUntil?: string;
  createdAt: string;
  updatedAt: string;
}

export type OfferFormValues = Pick<
  Offer,
  | "offerNumber"
  | "title"
  | "customerId"
  | "customerName"
  | "status"
  | "positions"
  | "taxRate"
  | "notes"
  | "validUntil"
>;
