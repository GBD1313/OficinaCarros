import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CustomerService } from './services/customer';
import { Customer } from './models/customer.model';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  clientes: Customer[] = [];

  constructor(
    private customerService: CustomerService,
    private cdr: ChangeDetectorRef // <-- 1. Contratamos o "Despertador"
  ) {}

  ngOnInit(): void {
    this.customerService.getCustomers().subscribe({
      next: (dadosQueVieramDoBackEnd) => {
        console.log("Chegou a encomenda do C#!!!", dadosQueVieramDoBackEnd);
        this.clientes = dadosQueVieramDoBackEnd;
        
        // <-- 2. Dizemos ao Angular: "Acorda e atualiza o HTML agora!"
        this.cdr.detectChanges(); 
      },
      error: (erro) => {
        console.error('Ops! Erro ao ligar à base de dados:', erro);
      }
    });
  }
}