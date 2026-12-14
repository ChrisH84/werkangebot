/*
  Beispiel für die spätere Dashboard-Umstellung.
  Nicht direkt als HomeScreen.tsx kopieren, sondern die Selektoren in die bestehende
  HomeScreen integrieren.
*/
import { useOfferStore } from "@/stores/offerStore";
import { storedOfferTotal } from "@/lib/offerCalculations";

export function useOfferDashboardMetrics() {
  const offers = useOfferStore((state) => state.offers);

  return {
    openOffers: offers.filter((offer) => offer.status === "Entwurf" || offer.status === "Versendet").length,
    acceptedOffers: offers.filter((offer) => offer.status === "Angenommen").length,
    totalVolume: offers.reduce((sum, offer) => sum + storedOfferTotal(offer), 0),
    recentOffers: offers.slice(0, 3),
  };
}
