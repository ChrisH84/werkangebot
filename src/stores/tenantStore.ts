
import {create} from 'zustand';
import {persist} from 'zustand/middleware';
import type {Tenant} from '@/types/Tenant';
interface TenantStore{tenants:Tenant[];currentTenantId?:string;addTenant:(t:Omit<Tenant,'id'|'createdAt'>)=>void;updateTenant:(id:string,t:Partial<Tenant>)=>void;removeTenant:(id:string)=>void;selectTenant:(id:string)=>void;}
export const useTenantStore=create<TenantStore>()(persist((set)=>({tenants:[],currentTenantId:undefined,addTenant:(t)=>set(s=>{const n={...t,id:crypto.randomUUID(),createdAt:new Date().toISOString()};return {tenants:[n,...s.tenants],currentTenantId:s.currentTenantId||n.id}}),updateTenant:(id,t)=>set(s=>({tenants:s.tenants.map(x=>x.id===id?{...x,...t}:x)})),removeTenant:(id)=>set(s=>({tenants:s.tenants.filter(x=>x.id!==id),currentTenantId:s.currentTenantId===id?s.tenants.find(x=>x.id!==id)?.id: s.currentTenantId})),selectTenant:(id)=>set({currentTenantId:id})}),{name:'offer-assistant-tenants'}));
