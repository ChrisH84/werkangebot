import type { Customer, CustomerFormValues } from "./Customer";

export interface CustomerStore {
  customers: Customer[];
  addCustomer: (values: CustomerFormValues) => Customer;
  updateCustomer: (id: string, values: CustomerFormValues) => void;
  removeCustomer: (id: string) => void;
  getCustomerById: (id: string) => Customer | undefined;
  clearCustomers: () => void;
  getCustomersByTenant: (tenantId: string) => Customer[];
}
