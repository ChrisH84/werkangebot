export interface Customer {
  id: string;

  tenantId: string;

  companyName: string;
  contactName: string;
  email: string;
  phone: string;
  address: string;

  createdAt: string;
  updatedAt?: string;
}

export type CustomerFormValues = Pick<
  Customer,
  "companyName" | "contactName" | "email" | "phone" | "address"
>;
