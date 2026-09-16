import { Edit3, Mail, Phone, Trash2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { Customer } from "@/types";
import { UI } from "@/constants/ui";

interface CustomerCardProps {
  customer: Customer;
  onEdit: (customer: Customer) => void;
  onDelete: (customer: Customer) => void;
}

function initials(value: string) {
  return value
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

export function CustomerCard({ customer, onEdit, onDelete }: CustomerCardProps) {
  return (
    <Card className={UI.card}>
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="grid h-12 w-12 place-items-center rounded-2xl bg-blue-50 font-bold text-[#1E3A5F] dark:bg-blue-500/10 dark:text-blue-300">
            {initials(customer.companyName) || "K"}
          </div>

          <div className="flex gap-2">
            <Button variant="ghost" size="icon" className="rounded-xl" aria-label="Kunde bearbeiten" onClick={() => onEdit(customer)}>
              <Edit3 size={16} />
            </Button>
            <Button variant="ghost" size="icon" className="rounded-xl text-red-600 hover:text-red-700" aria-label="Kunde löschen" onClick={() => onDelete(customer)}>
              <Trash2 size={16} />
            </Button>
          </div>
        </div>

        <h3 className="mt-4 font-semibold">{customer.companyName}</h3>
        {customer.contactName && (
          <p className="mt-1 text-sm text-slate-500">{customer.contactName}</p>
        )}

        <div className="mt-4 space-y-2 text-sm text-slate-500">
          {customer.email && (
            <a className="flex items-center gap-2 hover:text-orange-600" href={`mailto:${customer.email}`}>
              <Mail size={15} />
              <span className="truncate">{customer.email}</span>
            </a>
          )}
          {customer.phone && (
            <a className="flex items-center gap-2 hover:text-orange-600" href={`tel:${customer.phone}`}>
              <Phone size={15} />
              {customer.phone}
            </a>
          )}
        </div>

        {customer.address && (
          <p className="mt-4 whitespace-pre-line border-t border-white/50 pt-4 text-sm text-slate-500 dark:border-white/10">
            {customer.address}
          </p>
        )}

        <Button variant="outline" className="mt-5 w-full rounded-xl" onClick={() => onEdit(customer)}>
          <Edit3 className="mr-2" size={16} />
          Kunde bearbeiten
        </Button>
      </CardContent>
    </Card>
  );
}
