import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { euro } from "@/lib/format";
import type {
    OfferPosition
}
    from "@/types";

export function PositionCard({ item, update, remove }: { item: OfferPosition; update: (p: Partial<OfferPosition>) => void; remove: () => void }) { return <Card className="card-premium"><CardContent className="p-5"><div className="flex justify-between"><div><b>{item.title}</b><p className="text-sm text-slate-500">{item.description}</p></div><Button variant="ghost" size="icon" onClick={remove}><Trash2 /></Button></div><div className="mt-4 grid gap-3 sm:grid-cols-3"><div><Label>Menge</Label><Input type="number" value={item.quantity} onChange={e => update({ quantity: +e.target.value })} /></div><div><Label>Einheit</Label><Input value={item.unit} onChange={e => update({ unit: e.target.value })} /></div><div><Label>Einzelpreis</Label><Input type="number" value={item.unitPrice} onChange={e => update({ unitPrice: +e.target.value })} /></div></div><p className="mt-4 text-right font-bold">{euro.format(item.quantity * item.unitPrice)}</p></CardContent></Card> }