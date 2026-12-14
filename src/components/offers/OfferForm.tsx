import { useEffect, useMemo, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { OfferPositionEditor } from "./OfferPositionEditor";
import type {
  Customer,
  Offer,
  OfferFormValues,
  OfferPosition,
  OfferStatus,
} from "@/types";
import { UI } from "@/constants/ui";
import { euro } from "@/lib/format";
import {
  offerSubtotal,
  offerTax,
  offerTotal,
} from "@/lib/offerCalculations";

interface OfferFormProps {
  customers: Customer[];
  suggestedOfferNumber: string;
  offer?: Offer;
  onSubmit: (values: OfferFormValues) => void;
  onCancel: () => void;
}

const statuses: OfferStatus[] = [
  "Entwurf",
  "Versendet",
  "Angenommen",
  "Abgelehnt",
];

function startingPositions(offer?: Offer): OfferPosition[] {
  if (offer) return offer.positions.map((position) => ({ ...position }));
  return [
    {
      id: crypto.randomUUID(),
      title: "",
      description: "",
      quantity: 1,
      unit: "Stk.",
      unitPrice: 0,
    },
  ];
}

export function OfferForm({
  customers,
  suggestedOfferNumber,
  offer,
  onSubmit,
  onCancel,
}: OfferFormProps) {
  const [offerNumber, setOfferNumber] = useState("");
  const [title, setTitle] = useState("");
  const [customerId, setCustomerId] = useState("");
  const [status, setStatus] = useState<OfferStatus>("Entwurf");
  const [positions, setPositions] = useState<OfferPosition[]>([]);
  const [taxRate, setTaxRate] = useState(20);
  const [validUntil, setValidUntil] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    setOfferNumber(offer?.offerNumber ?? suggestedOfferNumber);
    setTitle(offer?.title ?? "");
    setCustomerId(offer?.customerId ?? customers[0]?.id ?? "");
    setStatus(offer?.status ?? "Entwurf");
    setPositions(startingPositions(offer));
    setTaxRate(offer?.taxRate ?? 20);
    setValidUntil(offer?.validUntil ?? "");
    setNotes(offer?.notes ?? "");
    setError("");
  }, [offer, suggestedOfferNumber, customers]);

  const selectedCustomer = customers.find((customer) => customer.id === customerId);
  const subtotal = useMemo(() => offerSubtotal(positions), [positions]);
  const tax = useMemo(() => offerTax(positions, taxRate), [positions, taxRate]);
  const total = useMemo(() => offerTotal(positions, taxRate), [positions, taxRate]);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!title.trim()) return setError("Bitte eine Angebotsbezeichnung eingeben.");
    if (!selectedCustomer) return setError("Bitte einen Kunden auswählen.");
    if (positions.length === 0) return setError("Bitte mindestens eine Position anlegen.");
    if (positions.some((position) => !position.title.trim())) {
      return setError("Jede Position benötigt eine Leistungsbezeichnung.");
    }
    if (positions.some((position) => position.quantity < 0 || position.unitPrice < 0)) {
      return setError("Mengen und Preise dürfen nicht negativ sein.");
    }

    onSubmit({
      offerNumber: offerNumber.trim(),
      title: title.trim(),
      customerId: selectedCustomer.id,
      customerName: selectedCustomer.companyName,
      status,
      positions,
      taxRate,
      validUntil: validUntil || undefined,
      notes,
    });
  };

  return (
    <form className="space-y-6" onSubmit={submit}>
      {customers.length === 0 && (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
          Lege zuerst mindestens einen Kunden im Kundenbereich an.
        </div>
      )}

      {error && (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          {error}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="offerNumber">Angebotsnummer *</Label>
          <Input
            id="offerNumber"
            value={offerNumber}
            onChange={(event) => setOfferNumber(event.target.value)}
            className="mt-1.5 rounded-xl"
          />
        </div>
        <div>
          <Label htmlFor="offerStatus">Status</Label>
          <select
            id="offerStatus"
            value={status}
            onChange={(event) => setStatus(event.target.value as OfferStatus)}
            className="mt-1.5 h-9 w-full rounded-xl border bg-white/70 px-3 text-sm outline-none focus:ring-2 focus:ring-orange-500 dark:bg-slate-950/40"
          >
            {statuses.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="offerTitle">Angebotsbezeichnung *</Label>
          <Input
            id="offerTitle"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="z. B. Terrasse aus Lärche"
            className="mt-1.5 rounded-xl"
          />
        </div>
        <div>
          <Label htmlFor="offerCustomer">Kunde *</Label>
          <select
            id="offerCustomer"
            value={customerId}
            onChange={(event) => setCustomerId(event.target.value)}
            className="mt-1.5 h-9 w-full rounded-xl border bg-white/70 px-3 text-sm outline-none focus:ring-2 focus:ring-orange-500 dark:bg-slate-950/40"
          >
            <option value="">Kunde auswählen</option>
            {customers.map((customer) => (
              <option key={customer.id} value={customer.id}>
                {customer.companyName}
              </option>
            ))}
          </select>
        </div>
        <div>
          <Label htmlFor="validUntil">Gültig bis</Label>
          <Input
            id="validUntil"
            type="date"
            value={validUntil}
            onChange={(event) => setValidUntil(event.target.value)}
            className="mt-1.5 rounded-xl"
          />
        </div>
      </div>

      <OfferPositionEditor positions={positions} onChange={setPositions} />

      <div className="grid gap-5 lg:grid-cols-[1fr_280px]">
        <div>
          <Label htmlFor="offerNotes">Notizen und Bedingungen</Label>
          <textarea
            id="offerNotes"
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
            rows={5}
            placeholder="Optionale Hinweise, Zahlungsbedingungen oder Ausschlüsse"
            className="mt-1.5 w-full rounded-xl border bg-white/70 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-orange-500 dark:bg-slate-950/40"
          />
        </div>

        <div className="rounded-2xl border border-white/60 bg-white/55 p-4 backdrop-blur dark:border-white/10 dark:bg-slate-950/30">
          <div className="flex items-center justify-between gap-3">
            <Label htmlFor="taxRate">USt.-Satz</Label>
            <div className="flex items-center gap-2">
              <Input
                id="taxRate"
                type="number"
                min="0"
                max="100"
                step="0.1"
                value={taxRate}
                onChange={(event) => setTaxRate(Number(event.target.value))}
                className="w-20 rounded-xl text-right"
              />
              <span>%</span>
            </div>
          </div>
          <div className="mt-4 space-y-2 border-t border-white/60 pt-4 text-sm dark:border-white/10">
            <div className="flex justify-between"><span>Netto</span><span>{euro.format(subtotal)}</span></div>
            <div className="flex justify-between"><span>USt.</span><span>{euro.format(tax)}</span></div>
            <div className="flex justify-between pt-2 text-lg font-bold"><span>Gesamt</span><span>{euro.format(total)}</span></div>
          </div>
        </div>
      </div>

      <div className="flex flex-col-reverse gap-3 border-t border-white/50 pt-5 sm:flex-row sm:justify-end dark:border-white/10">
        <Button type="button" variant="outline" className="rounded-xl" onClick={onCancel}>
          Abbrechen
        </Button>
        <Button type="submit" disabled={customers.length === 0} className={UI.primary}>
          {offer ? "Änderungen speichern" : "Angebot anlegen"}
        </Button>
      </div>
    </form>
  );
}
