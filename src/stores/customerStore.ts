import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Customer, CustomerFormValues, CustomerStore } from "@/types";
import { useTenantStore } from "./tenantStore";


function createCustomer(values: CustomerFormValues): Customer {
  const now = new Date().toISOString();
  const tenantId = useTenantStore.getState().currentTenantId ?? "";

  return {
    id: crypto.randomUUID(),
    tenantId,
    ...values,
    createdAt: now,
    updatedAt: now,
  };
}

export const useCustomerStore = create<CustomerStore>()(
  persist(
    (set, get) => ({
      customers: [],

      addCustomer: (values) => {
        const customer = createCustomer(values);

        set((state) => ({
          customers: [customer, ...state.customers],
        }));

        return customer;
      },

      updateCustomer: (id, values) => {
        set((state) => ({
          customers: state.customers.map((customer) =>
            customer.id === id
              ? {
                ...customer,
                ...values,
                updatedAt: new Date().toISOString(),
              }
              : customer,
          ),
        }));
      },

      removeCustomer: (id) => {
        set((state) => ({
          customers: state.customers.filter((customer) => customer.id !== id),
        }));
      },

      getCustomerById: (id) => get().customers.find((customer) => customer.id === id),

      clearCustomers: () => set({ customers: [] }),
      getCustomersByTenant: (tenantId) => get().customers.filter((customer) => customer.tenantId === tenantId),
    }),
    {
      name: "offer-assistant-customers",
      version: 1,
      partialize: (state) => ({ customers: state.customers }),
    },
  ),
);
