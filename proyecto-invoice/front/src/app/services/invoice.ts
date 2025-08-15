import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { InvoiceModel } from '../model/Invoice';

@Injectable({
  providedIn: 'root'
})
export class InvoiceService {
  private apiUrl = 'http://localhost:3000/api'; // URL del backend

  constructor(private http: HttpClient) { }

  // Obtener los datos de la factura
  getInvoice(): Observable<InvoiceModel> {
    console.log('InvoiceService: Solicitando datos del backend...');
    return this.http.get<InvoiceModel>(`${this.apiUrl}/invoice`);
  }

  // Verificar estado del backend
  checkBackendHealth(): Observable<any> {
    console.log('InvoiceService: Verificando salud del backend...');
    return this.http.get(`${this.apiUrl}/health`);
  }
}