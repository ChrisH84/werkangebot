import { OfferPosition } from "./OfferPosition";

export type OfferStatus =
    | "Entwurf"
    | "Versendet"
    | "Angenommen"
    | "Abgelehnt";

export interface Offer {
    id?: string | number;

    no: string;

    title: string;

    customer: string;

    amount: number;

    status: OfferStatus;

    offerNumber?: string;

    customerId?: string;

    customerName?: string;

    positions?: OfferPosition[];

    subtotal?: number;

    taxAmount?: number;

    totalAmount?: number;

    createdAt?: string;

    updatedAt?: string;
}