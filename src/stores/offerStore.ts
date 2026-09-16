import { create } from "zustand";
import { persist }
    from "zustand/middleware";

import {
    offers
}
    from "@/data/mockData";

import {
    OfferStore
} from "@/types";

export const useOfferStore =
    create<OfferStore>()(
        persist((set) => ({

            offers,

            addOffer: (offer) =>
                set((state) => ({
                    offers: [
                        ...state.offers,
                        offer
                    ]
                })),

            removeOffer: (id) =>
                set((state) => ({
                    offers:
                        state.offers.filter(
                            (x) => x.id !== id
                        )
                })),

            updateOffer: (offer) =>
                set((state) => ({
                    offers:
                        state.offers.map(
                            (x) =>
                                x.id === offer.id
                                    ? offer
                                    : x
                        )
                }))
        }),
            {
                name: "offer-assistant-offers"
            }
        ));