import { Component, OnInit } from '@angular/core';
import { InvoiceService } from '../../services/invoice';
import { InvoiceModel } from '../../model/Invoice';
import {CompanyView} from "../company-view/company-view"
import {CustomerView} from "../customer-view/customer-view"
import {InvoiceItemComp} from "../invoice-item/invoice-item"

@Component({
  selector: 'app-invoice',
  imports:[CompanyView, CustomerView, InvoiceItemComp],
  templateUrl: './invoice.html',
  styleUrls: ['./invoice.css']
})
export class InvoiceComponent implements OnInit {
  
  invoice!: InvoiceModel;

  constructor(private service: InvoiceService) {}

  ngOnInit(): void {
    this.service.getInvoice().subscribe(
      (data: InvoiceModel) => {
        this.invoice = data;
        console.log('Datos recibidos del backend:', data);
      },
      (error) => {
        console.error ('Error al obtener datos de backend:',error);
        console.error('Asegúrate de que el backend esté en puerto 3000');
      }
    );
  }
}