import {
    useOfferStore
}
    from "@/stores/offerStore";
import { OfferRow } from "@/components/offers/OfferRow";

export function OffersScreen({ edit }: { edit: () => void }) {
    const offers = useOfferStore((state) => state.offers);
    return <div><h1 className="mb-6 text-3xl font-bold">Angebote</h1><div className="space-y-3">{offers.map(o => <OfferRow key={o.no} offer={o} onOpen={edit} />)}</div></div>
}