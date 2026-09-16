import type { Customer, CustomerFormValues } from "./Customer";
import type { Offer } from "./Offer";

export interface CustomerStore {
  customers: Customer[];
  addCustomer: (values: CustomerFormValues) => Customer;
  updateCustomer: (id: string, values: CustomerFormValues) => void;
  removeCustomer: (id: string) => void;
  getCustomerById: (id: string) => Customer | undefined;
  clearCustomers: () => void;
}

export interface OfferStore {
  offers: Offer[];
  addOffer: (offer: Offer) => void;
  updateOffer: (offer: Offer) => void;
  removeOffer: (id: string) => void;
}
