import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import type { Customer } from "@/types";
import { UI } from "@/constants/ui";

interface DeleteCustomerDialogProps {
  customer?: Customer;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
}

export function DeleteCustomerDialog({
  customer,
  open,
  onOpenChange,
  onConfirm,
}: DeleteCustomerDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className={`max-w-md rounded-3xl ${UI.glassStrong}`}>
        <DialogHeader>
          <DialogTitle>Kunde wirklich löschen?</DialogTitle>
          <DialogDescription>
            {customer
              ? `„${customer.companyName}“ wird dauerhaft aus der lokalen Kundenliste entfernt.`
              : "Der Kunde wird dauerhaft entfernt."}
          </DialogDescription>
        </DialogHeader>

        <DialogFooter className="gap-2 sm:gap-0">
          <Button variant="outline" className="rounded-xl" onClick={() => onOpenChange(false)}>
            Abbrechen
          </Button>
          <Button
            variant="destructive"
            className="rounded-xl"
            onClick={() => {
              onConfirm();
              onOpenChange(false);
            }}
          >
            Kunde löschen
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
