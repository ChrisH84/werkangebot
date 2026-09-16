import { LucideIcon } from "lucide-react";

export type ScreenKey =
    | "home"
    | "offers"
    | "customers"
    | "settings";

export interface NavigationItem {
    key: ScreenKey;

    label: string;

    icon: LucideIcon;
}