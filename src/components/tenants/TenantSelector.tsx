import {
    useState
} from "react";

import {
    Building2,
    Check
} from "lucide-react";

import {
    Button
} from "@/components/ui/button";

import { useTenantStore } from "@/stores/tenantStore";

export function TenantSelector() {

    const [isOpen, setIsOpen] = useState(false);

    const tenants =
        useTenantStore(
            (state) => state.tenants
        );

    const currentTenantId =
        useTenantStore(
            (state) => state.currentTenantId
        );

    const selectTenant =
        useTenantStore(
            (state) => state.selectTenant
        );

    const activeTenant =
        tenants.find(
            (tenant) =>
                tenant.id === currentTenantId
        );

    const handleSelectTenant = (tenantId: string) => {
        selectTenant(tenantId);
        setIsOpen(false);
    };

    return (
        <div className="relative">
            <Button
                variant="outline"
                type="button"
                onClick={() => setIsOpen((open) => !open)}
                className="
            min-w-[220px]
            justify-between
            rounded-xl
            bg-white/70
            backdrop-blur
          "
            >
                <span className="flex items-center gap-2">

                    <Building2 size={18} />

                    <span>
                        {
                            activeTenant?.companyName ??
                            "Mandant auswählen"
                        }
                    </span>

                </span>
            </Button>

            {isOpen && (
                <div className="absolute right-0 z-10 mt-2 w-[320px] rounded-xl border border-slate-200 bg-white p-2 shadow-lg">
                    <div className="space-y-1">
                        {
                            tenants.map(
                                (tenant) => (
                                    <button
                                        key={tenant.id}
                                        type="button"
                                        onClick={() =>
                                            handleSelectTenant(
                                                tenant.id
                                            )
                                        }
                                        className="
                    flex
                    w-full
                    items-center
                    justify-between
                    rounded-lg
                    px-3
                    py-2
                    text-left
                    hover:bg-slate-100
                    dark:hover:bg-slate-800
                  "
                                    >
                                        <div>
                                            <div className="font-medium">
                                                {
                                                    tenant.companyName
                                                }
                                            </div>

                                            <div
                                                className="
                        text-xs
                        text-slate-500
                      "
                                            >
                                                {tenant.email}
                                            </div>
                                        </div>

                                        {
                                            tenant.id ===
                                            currentTenantId && (
                                                <Check
                                                    size={18}
                                                    className="
                          text-green-600
                        "
                                                />
                                            )
                                        }
                                    </button>
                                )
                            )
                        }
                    </div>
                </div>
            )}
        </div>
    );
}