
import {useTenantStore} from '@/stores/tenantStore';
export function TenantManagementScreen(){const {tenants,currentTenantId}=useTenantStore();return <div><h1>Mandanten</h1><p>Aktiv: {currentTenantId}</p><p>Anzahl: {tenants.length}</p></div>}
