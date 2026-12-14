import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import type { Offer } from "@/types";
import { UI } from "@/constants/ui";

export function DeleteOfferDialog({
  offer,
  open,
  onOpenChange,
  onConfirm,
}: {
  offer?: Offer;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className={`max-w-md rounded-3xl ${UI.glassStrong}`}>
        <DialogHeader><DialogTitle>Angebot wirklich löschen?</DialogTitle></DialogHeader>
        <p className="text-sm text-slate-500">
          {offer ? `${offer.offerNumber} „${offer.title}“ wird dauerhaft entfernt.` : "Das Angebot wird dauerhaft entfernt."}
        </p>
        <div className="flex justify-end gap-3 pt-3">
          <Button variant="outline" onClick={() => onOpenChange(false)}>Abbrechen</Button>
          <Button
            className="bg-red-600 text-white hover:bg-red-700"
            onClick={() => { onConfirm(); onOpenChange(false); }}
          >
            Angebot löschen
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
