import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { OfferForm } from "./OfferForm";
import type { Customer, Offer, OfferFormValues } from "@/types";
import { UI } from "@/constants/ui";

interface OfferDialogProps {
  open: boolean;
  offer?: Offer;
  customers: Customer[];
  suggestedOfferNumber: string;
  onOpenChange: (open: boolean) => void;
  onSave: (values: OfferFormValues) => void;
}

export function OfferDialog({
  open,
  offer,
  customers,
  suggestedOfferNumber,
  onOpenChange,
  onSave,
}: OfferDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className={`max-h-[94vh] max-w-5xl overflow-y-auto rounded-3xl ${UI.glassStrong}`}>
        <DialogHeader>
          <DialogTitle>{offer ? "Angebot bearbeiten" : "Neues Angebot"}</DialogTitle>
        </DialogHeader>
        <OfferForm
          offer={offer}
          customers={customers}
          suggestedOfferNumber={suggestedOfferNumber}
          onSubmit={(values) => {
            onSave(values);
            onOpenChange(false);
          }}
          onCancel={() => onOpenChange(false)}
        />
      </DialogContent>
    </Dialog>
  );
}
