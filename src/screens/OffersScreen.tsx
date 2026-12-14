import { useMemo, useState } from "react";
import { FileText, Plus, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { OfferCard } from "@/components/offers/OfferCard";
import { OfferDialog } from "@/components/offers/OfferDialog";
import { DeleteOfferDialog } from "@/components/offers/DeleteOfferDialog";
import { useOfferStore } from "@/stores/offerStore";
import { useCustomerStore } from "@/stores/customerStore";
import type { Offer, OfferFormValues, OfferStatus } from "@/types";
import { generateOfferNumber } from "@/lib/offerNumber";
import { UI } from "@/constants/ui";

const statusOptions: Array<"Alle" | OfferStatus> = [
    "Alle",
    "Entwurf",
    "Versendet",
    "Angenommen",
    "Abgelehnt",
];

export function OffersScreen(_props: { edit?: () => void }) {
    void _props;
    const offers = useOfferStore((state) => state.offers);
    const addOffer = useOfferStore((state) => state.addOffer);
    const updateOffer = useOfferStore((state) => state.updateOffer);
    const removeOffer = useOfferStore((state) => state.removeOffer);
    const duplicateOffer = useOfferStore((state) => state.duplicateOffer);
    const customers = useCustomerStore((state) => state.customers);

    const [query, setQuery] = useState("");
    const [status, setStatus] = useState<"Alle" | OfferStatus>("Alle");
    const [formOpen, setFormOpen] = useState(false);
    const [deleteOpen, setDeleteOpen] = useState(false);
    const [selectedOffer, setSelectedOffer] = useState<Offer>();

    const filteredOffers = useMemo(() => {
        const normalized = query.trim().toLocaleLowerCase("de-AT");
        return offers.filter((offer) => {
            const matchesStatus = status === "Alle" || offer.status === status;
            const matchesQuery =
                !normalized ||
                [offer.offerNumber, offer.title, offer.customerName, offer.notes]
                    .join(" ")
                    .toLocaleLowerCase("de-AT")
                    .includes(normalized);
            return matchesStatus && matchesQuery;
        });
    }, [offers, query, status]);

    const openCreate = () => {
        setSelectedOffer(undefined);
        setFormOpen(true);
    };

    const openEdit = (offer: Offer) => {
        setSelectedOffer(offer);
        setFormOpen(true);
    };

    const openDelete = (offer: Offer) => {
        setSelectedOffer(offer);
        setDeleteOpen(true);
    };

    const save = (values: OfferFormValues) => {
        if (selectedOffer) updateOffer(selectedOffer.id, values);
        else addOffer(values);
        setSelectedOffer(undefined);
    };

    return (
        <div>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Angebote</h1>
                    <p className="mt-2 text-slate-500">Angebote erstellen, bearbeiten, kopieren und verwalten.</p>
                </div>
                <Button className={UI.primary} onClick={openCreate} disabled={customers.length === 0}>
                    <Plus size={18} />
                    Neues Angebot
                </Button>
            </div>

            {customers.length === 0 && (
                <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
                    Bevor du ein Angebot anlegen kannst, benötigst du mindestens einen Kunden.
                </div>
            )}

            <div className="mt-6 grid gap-3 md:grid-cols-[1fr_220px]">
                <div className="relative">
                    <Search className="pointer-events-none absolute left-3 top-3 text-slate-400" size={18} />
                    <Input
                        value={query}
                        onChange={(event) => setQuery(event.target.value)}
                        placeholder="Angebotsnummer, Titel oder Kunde suchen"
                        className="h-11 rounded-xl bg-white/70 pl-10 backdrop-blur dark:bg-slate-900/70"
                    />
                </div>
                <select
                    value={status}
                    onChange={(event) => setStatus(event.target.value as "Alle" | OfferStatus)}
                    className="h-11 rounded-xl border bg-white/70 px-3 text-sm outline-none backdrop-blur focus:ring-2 focus:ring-orange-500 dark:bg-slate-900/70"
                >
                    {statusOptions.map((item) => <option key={item}>{item}</option>)}
                </select>
            </div>

            {filteredOffers.length > 0 ? (
                <div className="mt-5 grid grid-cols-1 gap-5 xl:grid-cols-2 2xl:grid-cols-3">
                    {filteredOffers.map((offer) => (
                        <OfferCard
                            key={offer.id}
                            offer={offer}
                            onEdit={openEdit}
                            onDelete={openDelete}
                            onDuplicate={(item) => duplicateOffer(item.id)}
                        />
                    ))}
                </div>
            ) : (
                <div className={`mt-6 flex flex-col items-center p-10 text-center ${UI.card}`}>
                    <div className="grid h-14 w-14 place-items-center rounded-2xl bg-orange-50 text-orange-600 dark:bg-orange-500/10">
                        <FileText size={25} />
                    </div>
                    <h2 className="mt-4 text-lg font-semibold">
                        {offers.length === 0 ? "Noch keine Angebote vorhanden" : "Keine Treffer gefunden"}
                    </h2>
                    <p className="mt-2 max-w-md text-sm text-slate-500">
                        {offers.length === 0
                            ? "Lege dein erstes Angebot an und füge die benötigten Leistungen hinzu."
                            : "Ändere den Suchbegriff oder den Statusfilter."}
                    </p>
                    {offers.length === 0 && customers.length > 0 && (
                        <Button className={`mt-5 ${UI.primary}`} onClick={openCreate}>
                            <Plus size={18} />
                            Erstes Angebot anlegen
                        </Button>
                    )}
                </div>
            )}

            <OfferDialog
                open={formOpen}
                offer={selectedOffer}
                customers={customers}
                suggestedOfferNumber={generateOfferNumber(offers)}
                onOpenChange={(open) => {
                    setFormOpen(open);
                    if (!open) setSelectedOffer(undefined);
                }}
                onSave={save}
            />

            <DeleteOfferDialog
                open={deleteOpen}
                offer={selectedOffer}
                onOpenChange={(open) => {
                    setDeleteOpen(open);
                    if (!open) setSelectedOffer(undefined);
                }}
                onConfirm={() => {
                    if (selectedOffer) removeOffer(selectedOffer.id);
                    setSelectedOffer(undefined);
                }}
            />
        </div>
    );
}
