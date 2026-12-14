import type {
    Customer,
    OfferPosition,
} from "@/types";

/* ==================================================
   OFFER POSITIONS
   ================================================== */

export const initialPositions: OfferPosition[] = [
    {
        id: "position-1",
        title: "Terrassenbelag Lärche",
        description: "Lärchendielen, gehobelt, 28 mm",
        quantity: 30,
        unit: "m²",
        unitPrice: 89,
    },

    {
        id: "position-2",
        title: "Aluminium-Unterkonstruktion",
        description:
            "Inklusive Abstandhalter und Befestigung",
        quantity: 30,
        unit: "m²",
        unitPrice: 45,
    },

    {
        id: "position-3",
        title: "Montage",
        description:
            "Fachgerechte Montage und Ausrichtung",
        quantity: 30,
        unit: "m²",
        unitPrice: 35,
    },
];

/* ==================================================
   OFFERS
   ================================================== */

/* ==================================================
   CUSTOMERS
   ================================================== */

export const customers: Customer[] = [
    {
        id: "cust-1",
        tenantId: "tenant-default",
        companyName: "Familie Müller",
        contactName: "Familie Müller",
        email: "mueller@beispiel.at",
        phone: "+43 664 1234567",
        address: "Müllerweg 12\n6020 Innsbruck",
        createdAt: "2026-01-10T08:30:00.000Z",
        updatedAt: "2026-01-10T08:30:00.000Z",
    },

    {
        id: "cust-2",
        tenantId: "tenant-default",
        companyName: "Martin Huber",
        contactName: "Martin Huber",
        email: "m.huber@beispiel.at",
        phone: "+43 676 2345678",
        address: "Huberstraße 8\n6020 Innsbruck",
        createdAt: "2026-02-12T09:00:00.000Z",
        updatedAt: "2026-02-12T09:00:00.000Z",
    },

    {
        id: "cust-3",
        tenantId: "tenant-default",
        companyName: "Anna Berger",
        contactName: "Anna Berger",
        email: "anna.berger@beispiel.at",
        phone: "+43 650 3456789",
        address: "Bergerweg 22\n6020 Innsbruck",
        createdAt: "2026-03-05T14:15:00.000Z",
        updatedAt: "2026-03-05T14:15:00.000Z",
    },

    {
        id: "cust-4",
        tenantId: "tenant-default",
        companyName: "Leonard Schuster",
        contactName: "Leonard Schuster",
        email: "leonard.schuster@beispiel.at",
        phone: "+43 664 555666",
        address: "Schusterplatz 3\n6020 Innsbruck",
        createdAt: "2026-04-08T11:05:00.000Z",
        updatedAt: "2026-04-08T11:05:00.000Z",
    },

    {
        id: "cust-5",
        tenantId: "tenant-default",
        companyName: "Huber GmbH",
        contactName: "Buchhaltung Huber",
        email: "office@huber-gmbh.at",
        phone: "+43 1 123456",
        address: "Hauptstraße 99\n1010 Wien",
        createdAt: "2026-05-14T10:45:00.000Z",
        updatedAt: "2026-05-14T10:45:00.000Z",
    },

    {
        id: "cust-6",
        tenantId: "tenant-default",
        companyName: "Christian Wagner",
        contactName: "Christian Wagner",
        email: "wagner@beispiel.at",
        phone: "+43 699 222333",
        address: "Wagnerallee 15\n6020 Innsbruck",
        createdAt: "2026-06-19T17:20:00.000Z",
        updatedAt: "2026-06-19T17:20:00.000Z",
    },
];

/* ==================================================
   DASHBOARD KPIS
   ================================================== */

export const dashboardMetrics = {
    openOffers: 17,
    acceptedOffers: 8,
    monthlyVolume: 84200,
    conversionRate: 42,
};

/* ==================================================
   AI SUGGESTIONS
   ================================================== */

export const aiSuggestions = [
    {
        id: 1,
        title: "Demontage ergänzen",
        description:
            "Wird bei ähnlichen Projekten häufig angeboten.",
    },

    {
        id: 2,
        title: "Entsorgung hinzufügen",
        description:
            "Alte Unterkonstruktion könnte entsorgt werden.",
    },

    {
        id: 3,
        title: "Anfahrt kalkulieren",
        description:
            "Position für Anfahrtskosten ergänzen.",
    },
];

/* ==================================================
   VOICE EXAMPLE
   ================================================== */

export const sampleTranscript =
    "30 Quadratmeter Terrasse aus Lärche mit Aluminium Unterkonstruktion für Familie Müller.";

/* ==================================================
   GENERATED POSITIONS
   ================================================== */

export const generatedPositions: OfferPosition[] = [
    {
        id: "generated-100",
        title: "Terrassenbelag Lärche",
        description:
            "Durch KI aus Spracheingabe erkannt",
        quantity: 30,
        unit: "m²",
        unitPrice: 89,
    },

    {
        id: "generated-101",
        title: "Aluminium-Unterkonstruktion",
        description:
            "Durch KI aus Spracheingabe erkannt",
        quantity: 30,
        unit: "m²",
        unitPrice: 45,
    },
];