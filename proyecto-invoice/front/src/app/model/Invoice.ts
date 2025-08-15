import { Company } from "./Company";
import { Customer } from "./Customer";
import { InvoiceItem } from "./InvoiceItem";

export class InvoiceModel {
    id!:string;
    company!:Company;
    customer!:Customer;
    item!:InvoiceItem[];
}