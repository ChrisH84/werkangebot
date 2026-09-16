export interface OfferPosition {
    id: string | number;

    title: string;

    description: string;

    quantity: number;

    unit: string;

    unitPrice: number;

    totalPrice?: number;

    price?: number;
}