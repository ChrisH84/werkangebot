import { Camera, Check, FileText, Mic, PenLine, Sparkles } from "lucide-react";
import { MetricCard } from "@/components/common/MetricCard";
import { ActionTile } from "@/components/common/ActionTile";
import { OfferRow } from "@/components/offers/OfferRow";
import {
    useOfferStore
}
    from "@/stores/offerStore";

export function HomeScreen({ record, edit }: { record: () => void; edit: () => void }) {
    const offers = useOfferStore((state) => state.offers);
    return <div className="space-y-8"><section><h1 className="text-3xl font-bold">Guten Morgen, Christopher</h1><p className="text-slate-500">Erstelle dein nächstes Angebot direkt von der Baustelle.</p></section><section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3"><MetricCard label="Offene Angebote" value="17" helper="3 neue Entwürfe" icon={FileText} /><MetricCard label="Angenommen" value="8" helper="diesen Monat" icon={Check} /><MetricCard label="Angebotsvolumen" value="84.200 €" helper="+12 %" icon={Sparkles} /></section><section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3"><ActionTile icon={Mic} title="Angebot sprechen" text="Projekt beschreiben" primary onClick={record} /><ActionTile icon={Camera} title="Notiz fotografieren" text="Notiz erfassen" onClick={record} /><ActionTile icon={PenLine} title="Manuell erstellen" text="Editor öffnen" onClick={edit} /></section><section className="space-y-3">{offers.map(o => <OfferRow key={o.offerNumber} offer={o} onOpen={edit} />)}</section></div>
}