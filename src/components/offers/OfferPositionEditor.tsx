import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { OfferPosition } from "@/types";
import { euro } from "@/lib/format";
import { positionTotal } from "@/lib/offerCalculations";

interface OfferPositionEditorProps {
  positions: OfferPosition[];
  onChange: (positions: OfferPosition[]) => void;
}

const emptyPosition = (): OfferPosition => ({
  id: crypto.randomUUID(),
  title: "",
  description: "",
  quantity: 1,
  unit: "Stk.",
  unitPrice: 0,
});

export function OfferPositionEditor({
  positions,
  onChange,
}: OfferPositionEditorProps) {
  const update = (id: string, patch: Partial<OfferPosition>) => {
    onChange(
      positions.map((position) =>
        position.id === id ? { ...position, ...patch } : position,
      ),
    );
  };

  const remove = (id: string) => {
    onChange(positions.filter((position) => position.id !== id));
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-semibold">Angebotspositionen</h3>
          <p className="text-sm text-slate-500">
            Mengen und Preise werden automatisch summiert.
          </p>
        </div>
        <Button
          type="button"
          variant="outline"
          className="rounded-xl"
          onClick={() => onChange([...positions, emptyPosition()])}
        >
          <Plus size={17} />
          Position
        </Button>
      </div>

      {positions.length === 0 && (
        <div className="rounded-2xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500 dark:border-slate-700">
          Noch keine Position vorhanden. Füge mindestens eine Position hinzu.
        </div>
      )}

      {positions.map((position, index) => (
        <div
          key={position.id}
          className="rounded-2xl border border-white/60 bg-white/55 p-4 shadow-sm backdrop-blur dark:border-white/10 dark:bg-slate-950/30"
        >
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold">Position {index + 1}</p>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="rounded-xl text-slate-400 hover:text-red-600"
              onClick={() => remove(position.id)}
              aria-label={`Position ${index + 1} löschen`}
            >
              <Trash2 size={17} />
            </Button>
          </div>

          <div className="mt-3 grid gap-3 sm:grid-cols-12">
            <div className="sm:col-span-7">
              <Label htmlFor={`position-title-${position.id}`}>Leistung *</Label>
              <Input
                id={`position-title-${position.id}`}
                value={position.title}
                onChange={(event) => update(position.id, { title: event.target.value })}
                placeholder="z. B. Terrassenbelag Lärche"
                className="mt-1.5 rounded-xl"
              />
            </div>
            <div className="sm:col-span-2">
              <Label htmlFor={`position-quantity-${position.id}`}>Menge</Label>
              <Input
                id={`position-quantity-${position.id}`}
                type="number"
                min="0"
                step="0.01"
                value={position.quantity}
                onChange={(event) =>
                  update(position.id, { quantity: Number(event.target.value) })
                }
                className="mt-1.5 rounded-xl"
              />
            </div>
            <div className="sm:col-span-3">
              <Label htmlFor={`position-unit-${position.id}`}>Einheit</Label>
              <Input
                id={`position-unit-${position.id}`}
                value={position.unit}
                onChange={(event) => update(position.id, { unit: event.target.value })}
                placeholder="m²"
                className="mt-1.5 rounded-xl"
              />
            </div>
            <div className="sm:col-span-8">
              <Label htmlFor={`position-description-${position.id}`}>Beschreibung</Label>
              <Input
                id={`position-description-${position.id}`}
                value={position.description}
                onChange={(event) =>
                  update(position.id, { description: event.target.value })
                }
                placeholder="Optionale Leistungsbeschreibung"
                className="mt-1.5 rounded-xl"
              />
            </div>
            <div className="sm:col-span-4">
              <Label htmlFor={`position-price-${position.id}`}>Einzelpreis netto</Label>
              <Input
                id={`position-price-${position.id}`}
                type="number"
                min="0"
                step="0.01"
                value={position.unitPrice}
                onChange={(event) =>
                  update(position.id, { unitPrice: Number(event.target.value) })
                }
                className="mt-1.5 rounded-xl"
              />
            </div>
          </div>

          <div className="mt-4 flex justify-end border-t border-white/60 pt-3 dark:border-white/10">
            <p className="text-sm text-slate-500">
              Positionssumme: <strong className="text-slate-900 dark:text-white">{euro.format(positionTotal(position))}</strong>
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
