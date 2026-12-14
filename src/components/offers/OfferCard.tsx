import { Copy, Edit3, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { StatusBadge } from "./StatusBadge";
import type { Offer } from "@/types";
import { UI } from "@/constants/ui";
import { euro } from "@/lib/format";
import { storedOfferTotal } from "@/lib/offerCalculations";

export function OfferCard({
  offer,
  onEdit,
  onDelete,
  onDuplicate,
}: {
  offer: Offer;
  onEdit: (offer: Offer) => void;
  onDelete: (offer: Offer) => void;
  onDuplicate: (offer: Offer) => void;
}) {
  return (
    <Card className={UI.card}>
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-slate-500">{offer.offerNumber}</p>
            <h3 className="mt-1 font-semibold">{offer.title}</h3>
            <p className="mt-1 text-sm text-slate-500">{offer.customerName}</p>
          </div>
          <StatusBadge status={offer.status} />
        </div>

        <div className="mt-5 flex items-end justify-between border-t border-white/60 pt-4 dark:border-white/10">
          <div>
            <p className="text-xs text-slate-500">Gesamt inkl. USt.</p>
            <p className="text-xl font-bold">{euro.format(storedOfferTotal(offer))}</p>
          </div>
          <p className="text-xs text-slate-500">{offer.positions.length} Positionen</p>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-2">
          <Button variant="outline" className="rounded-xl" onClick={() => onEdit(offer)}>
            <Edit3 size={16} />
            <span className="hidden sm:inline">Bearbeiten</span>
          </Button>
          <Button variant="outline" className="rounded-xl" onClick={() => onDuplicate(offer)}>
            <Copy size={16} />
            <span className="hidden sm:inline">Kopieren</span>
          </Button>
          <Button variant="outline" className="rounded-xl text-red-600" onClick={() => onDelete(offer)}>
            <Trash2 size={16} />
            <span className="hidden sm:inline">Löschen</span>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
