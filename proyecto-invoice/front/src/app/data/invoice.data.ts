import { InvoiceModel } from "../model/Invoice";

export const invoiceData: InvoiceModel = {
    id: "001",
    company: {
        ruc: "1234567890",
        name: "Clear Minds Consultores",
        address: {
            city: "Quito",
            principalStreet: "Juan Pablo Sanz",
            secondaryStreet: "Iñaquito",
            code: "N-57"
        },
    },
    customer: {
        id: "1753999364",
        name: "Sebastián",
        surname: "Chamorro",
        address: {
            city: "Quito",
            principalStreet: "Isla MArchena",
            secondaryStreet: "Isla Rabida",
            code: "OE5-375"
        },
    },
    item: [
        {
            id: 100,
            product: {
                id: 500,
                name: "Papas Rufles",
                price: 0.5,
                description: "Las mejores papas rufles de la ciudad",
                category: {
                    id: 1,
                    name: "Frituras"
                }
            },
            quantity: 23
        },
        {
            id: 101,
            product: {
                id: 550,
                name: "Doritos",
                price: 0.6,
                description: "De queso",
                category: {
                    id: 1,
                    name: "Frituras"
                }
            },
            quantity: 50
        },
        {
            id: 102,
            product: {
                id: 580,
                name: "Kchitos",
                price: 0.3,
                description: "Naturales",
                category: {
                    id: 1,
                    name: "Frituras"
                }
            },
            quantity: 25
        }
    ],
}