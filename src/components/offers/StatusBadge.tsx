import { Badge } from "@/components/ui/badge";
import type { OfferStatus } from "@/types";

const statusStyles: Record<OfferStatus, string> = {
  Entwurf: "bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300",
  Versendet: "bg-blue-100 text-blue-800 dark:bg-blue-500/15 dark:text-blue-300",
  Angenommen: "bg-emerald-100 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300",
  Abgelehnt: "bg-red-100 text-red-800 dark:bg-red-500/15 dark:text-red-300",
};

const dotStyles: Record<OfferStatus, string> = {
  Entwurf: "bg-amber-500",
  Versendet: "bg-blue-500",
  Angenommen: "bg-emerald-500",
  Abgelehnt: "bg-red-500",
};

export function StatusBadge({ status }: { status: OfferStatus }) {
  return (
    <Badge className={`gap-1.5 border-0 ${statusStyles[status]}`}>
      <span className={`h-2 w-2 rounded-full ${dotStyles[status]}`} />
      {status}
    </Badge>
  );
}
