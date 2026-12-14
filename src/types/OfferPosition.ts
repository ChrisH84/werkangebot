export interface OfferPosition {
  id: string;
  title: string;
  description: string;
  quantity: number;
  unit: string;
  unitPrice: number;
}

export type OfferPositionInput = Omit<OfferPosition, "id"> & { id?: string };
