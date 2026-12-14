
export const byTenant=(tenantId?:string)=> (item:{tenantId?:string})=> !tenantId || item.tenantId===tenantId;
