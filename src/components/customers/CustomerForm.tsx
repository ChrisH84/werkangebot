import { useEffect, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { Customer, CustomerFormValues } from "@/types";
import { UI } from "@/constants/ui";

interface CustomerFormProps {
  customer?: Customer;
  onSubmit: (values: CustomerFormValues) => void;
  onCancel: () => void;
  submitting?: boolean;
}

const emptyValues: CustomerFormValues = {
  companyName: "",
  contactName: "",
  email: "",
  phone: "",
  address: "",
};

export function CustomerForm({
  customer,
  onSubmit,
  onCancel,
  submitting = false,
}: CustomerFormProps) {
  const [values, setValues] = useState<CustomerFormValues>(emptyValues);
  const [errors, setErrors] = useState<Partial<Record<keyof CustomerFormValues, string>>>({});

  useEffect(() => {
    setValues(
      customer
        ? {
            companyName: customer.companyName,
            contactName: customer.contactName,
            email: customer.email,
            phone: customer.phone,
            address: customer.address,
          }
        : emptyValues,
    );
    setErrors({});
  }, [customer]);

  const setField = (field: keyof CustomerFormValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const validate = () => {
    const nextErrors: Partial<Record<keyof CustomerFormValues, string>> = {};

    if (!values.companyName.trim()) {
      nextErrors.companyName = "Firmen- oder Kundenname ist erforderlich.";
    }

    if (values.email.trim() && !/^\S+@\S+\.\S+$/.test(values.email.trim())) {
      nextErrors.email = "Bitte eine gültige E-Mail-Adresse eingeben.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) return;

    onSubmit({
      companyName: values.companyName.trim(),
      contactName: values.contactName.trim(),
      email: values.email.trim(),
      phone: values.phone.trim(),
      address: values.address.trim(),
    });
  };

  return (
    <form className="space-y-5" onSubmit={handleSubmit} noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Label htmlFor="companyName">Firma oder Kundenname *</Label>
          <Input
            id="companyName"
            value={values.companyName}
            onChange={(event) => setField("companyName", event.target.value)}
            placeholder="z. B. Familie Müller oder Musterbau GmbH"
            className="mt-1.5 rounded-xl bg-white/70 dark:bg-slate-950/40"
            aria-invalid={Boolean(errors.companyName)}
          />
          {errors.companyName && (
            <p className="mt-1.5 text-sm text-red-600">{errors.companyName}</p>
          )}
        </div>

        <div>
          <Label htmlFor="contactName">Ansprechpartner</Label>
          <Input
            id="contactName"
            value={values.contactName}
            onChange={(event) => setField("contactName", event.target.value)}
            placeholder="Vor- und Nachname"
            className="mt-1.5 rounded-xl bg-white/70 dark:bg-slate-950/40"
          />
        </div>

        <div>
          <Label htmlFor="phone">Telefon</Label>
          <Input
            id="phone"
            type="tel"
            value={values.phone}
            onChange={(event) => setField("phone", event.target.value)}
            placeholder="+43 664 1234567"
            className="mt-1.5 rounded-xl bg-white/70 dark:bg-slate-950/40"
          />
        </div>

        <div className="sm:col-span-2">
          <Label htmlFor="email">E-Mail</Label>
          <Input
            id="email"
            type="email"
            value={values.email}
            onChange={(event) => setField("email", event.target.value)}
            placeholder="kunde@beispiel.at"
            className="mt-1.5 rounded-xl bg-white/70 dark:bg-slate-950/40"
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email && (
            <p className="mt-1.5 text-sm text-red-600">{errors.email}</p>
          )}
        </div>

        <div className="sm:col-span-2">
          <Label htmlFor="address">Adresse</Label>
          <textarea
            id="address"
            value={values.address}
            onChange={(event) => setField("address", event.target.value)}
            placeholder={"Straße und Hausnummer\nPLZ Ort"}
            rows={3}
            className="mt-1.5 flex w-full rounded-xl border border-input bg-white/70 px-3 py-2 text-sm shadow-sm outline-none transition placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 dark:bg-slate-950/40"
          />
        </div>
      </div>

      <div className="flex flex-col-reverse gap-3 border-t border-white/50 pt-5 sm:flex-row sm:justify-end dark:border-white/10">
        <Button type="button" variant="outline" className="rounded-xl" onClick={onCancel}>
          Abbrechen
        </Button>
        <Button type="submit" disabled={submitting} className={UI.primary}>
          {customer ? "Änderungen speichern" : "Kunde anlegen"}
        </Button>
      </div>
    </form>
  );
}
