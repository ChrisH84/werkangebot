import type { Offer } from "@/types";

export function generateOfferNumber(offers: Offer[], date = new Date()) {
  const year = date.getFullYear();
  const prefix = `A-${year}-`;

  const highestSequence = offers.reduce((highest, offer) => {
    if (!offer.offerNumber.startsWith(prefix)) return highest;
    const sequence = Number(offer.offerNumber.slice(prefix.length));
    return Number.isFinite(sequence) ? Math.max(highest, sequence) : highest;
  }, 0);

  return `${prefix}${String(highestSequence + 1).padStart(5, "0")}`;
}
