import { useMemo, useState } from "react";
import { Plus, Search, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CustomerCard } from "@/components/customers/CustomerCard";
import { CustomerDialog } from "@/components/customers/CustomerDialog";
import { DeleteCustomerDialog } from "@/components/customers/DeleteCustomerDialog";
import { useCustomerStore } from "@/stores/customerStore";
import type { Customer, CustomerFormValues } from "@/types";
import { UI } from "@/constants/ui";

export function CustomersScreen() {
  const customers = useCustomerStore((state) => state.customers);
  const addCustomer = useCustomerStore((state) => state.addCustomer);
  const updateCustomer = useCustomerStore((state) => state.updateCustomer);
  const removeCustomer = useCustomerStore((state) => state.removeCustomer);

  const [query, setQuery] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer>();

  const filteredCustomers = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase("de-AT");
    if (!normalizedQuery) return customers;

    return customers.filter((customer) =>
      [
        customer.companyName,
        customer.contactName,
        customer.email,
        customer.phone,
        customer.address,
      ]
        .join(" ")
        .toLocaleLowerCase("de-AT")
        .includes(normalizedQuery),
    );
  }, [customers, query]);

  const openCreateDialog = () => {
    setSelectedCustomer(undefined);
    setFormOpen(true);
  };

  const openEditDialog = (customer: Customer) => {
    setSelectedCustomer(customer);
    setFormOpen(true);
  };

  const openDeleteDialog = (customer: Customer) => {
    setSelectedCustomer(customer);
    setDeleteOpen(true);
  };

  const saveCustomer = (values: CustomerFormValues) => {
    if (selectedCustomer) {
      updateCustomer(selectedCustomer.id, values);
    } else {
      addCustomer(values);
    }

    setSelectedCustomer(undefined);
  };

  const deleteCustomer = () => {
    if (!selectedCustomer) return;
    removeCustomer(selectedCustomer.id);
    setSelectedCustomer(undefined);
  };

  return (
    <div>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Kunden</h1>
          <p className="mt-2 text-slate-500">
            Kundendaten lokal erfassen, bearbeiten und verwalten.
          </p>
        </div>

        <Button className={UI.primary} onClick={openCreateDialog}>
          <Plus className="mr-2" size={18} />
          Neuer Kunde
        </Button>
      </div>

      <div className="relative mt-6">
        <Search className="pointer-events-none absolute left-3 top-3 text-slate-400" size={18} />
        <Input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Name, Ansprechpartner, E-Mail, Telefon oder Adresse suchen"
          className="h-11 rounded-xl bg-white/70 pl-10 backdrop-blur dark:bg-slate-900/70"
        />
      </div>

      {filteredCustomers.length > 0 ? (
        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2 2xl:grid-cols-3">
          {filteredCustomers.map((customer) => (
            <CustomerCard
              key={customer.id}
              customer={customer}
              onEdit={openEditDialog}
              onDelete={openDeleteDialog}
            />
          ))}
        </div>
      ) : (
        <div className={`mt-6 flex flex-col items-center p-10 text-center ${UI.card}`}>
          <div className="grid h-14 w-14 place-items-center rounded-2xl bg-orange-50 text-orange-600 dark:bg-orange-500/10">
            <Users size={25} />
          </div>
          <h2 className="mt-4 text-lg font-semibold">
            {customers.length === 0 ? "Noch keine Kunden vorhanden" : "Keine Treffer gefunden"}
          </h2>
          <p className="mt-2 max-w-md text-sm text-slate-500">
            {customers.length === 0
              ? "Lege deinen ersten Kunden an. Die Daten werden im lokalen Browser-Speicher gesichert."
              : "Ändere den Suchbegriff oder lösche den aktuellen Filter."}
          </p>
          {customers.length === 0 && (
            <Button className={`mt-5 ${UI.primary}`} onClick={openCreateDialog}>
              <Plus className="mr-2" size={18} />
              Ersten Kunden anlegen
            </Button>
          )}
        </div>
      )}

      <CustomerDialog
        open={formOpen}
        customer={selectedCustomer}
        onOpenChange={(open) => {
          setFormOpen(open);
          if (!open) setSelectedCustomer(undefined);
        }}
        onSave={saveCustomer}
      />

      <DeleteCustomerDialog
        open={deleteOpen}
        customer={selectedCustomer}
        onOpenChange={(open) => {
          setDeleteOpen(open);
          if (!open) setSelectedCustomer(undefined);
        }}
        onConfirm={deleteCustomer}
      />
    </div>
  );
}
