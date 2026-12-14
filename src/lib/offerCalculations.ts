import type { Offer, OfferPosition } from "@/types";

export function positionTotal(position: OfferPosition) {
  return roundCurrency(position.quantity * position.unitPrice);
}

export function offerSubtotal(positions: OfferPosition[]) {
  return roundCurrency(
    positions.reduce((sum, position) => sum + positionTotal(position), 0),
  );
}

export function offerTax(positions: OfferPosition[], taxRate: number) {
  return roundCurrency(offerSubtotal(positions) * (taxRate / 100));
}

export function offerTotal(positions: OfferPosition[], taxRate: number) {
  return roundCurrency(
    offerSubtotal(positions) + offerTax(positions, taxRate),
  );
}

export function storedOfferTotal(offer: Offer) {
  return offerTotal(offer.positions, offer.taxRate);
}

function roundCurrency(value: number) {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}
