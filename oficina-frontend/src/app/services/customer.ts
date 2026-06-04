import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Customer } from '../models/customer.model';

@Injectable({
  providedIn: 'root'
})
export class CustomerService {
  // ATENÇÃO: Confirma se a tua porta do C# é a 5063. Se for outra, muda aqui!
  private apiUrl = 'http://localhost:5063/api/Customers'; 

  // Injetamos o telefone (HttpClient) no construtor
  constructor(private http: HttpClient) { }

  // O método que vai ao Back-End buscar a lista
  getCustomers(): Observable<Customer[]> {
    return this.http.get<Customer[]>(this.apiUrl);
  }
}