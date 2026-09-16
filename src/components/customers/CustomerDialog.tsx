import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { CustomerForm } from "./CustomerForm";
import type { Customer, CustomerFormValues } from "@/types";
import { UI } from "@/constants/ui";

interface CustomerDialogProps {
  open: boolean;
  customer?: Customer;
  onOpenChange: (open: boolean) => void;
  onSave: (values: CustomerFormValues) => void;
}

export function CustomerDialog({
  open,
  customer,
  onOpenChange,
  onSave,
}: CustomerDialogProps) {
  const handleSave = (values: CustomerFormValues) => {
    onSave(values);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className={`max-h-[90vh] max-w-2xl overflow-y-auto rounded-3xl ${UI.glassStrong}`}>
        <DialogHeader>
          <DialogTitle>{customer ? "Kunde bearbeiten" : "Neuen Kunden anlegen"}</DialogTitle>
        </DialogHeader>

        <CustomerForm
          customer={customer}
          onSubmit={handleSave}
          onCancel={() => onOpenChange(false)}
        />
      </DialogContent>
    </Dialog>
  );
}
