import {
    useTenantStore
}
    from "@/stores/tenantStore";

export function useActiveTenant() {

    return useTenantStore(
        state =>
            state.currentTenantId
    );

}