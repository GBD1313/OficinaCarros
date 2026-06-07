import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
// Importamos o modelo com um "apelido" (CustomerModel) para não chocar com o nome da classe:
import { Customer as CustomerModel } from '../../models/customer.model'; 
import { CustomerService } from '../../services/customer';
import { CustomerDialog } from '../../components/customer-dialog/customer-dialog';

@Component({
  selector: 'app-customer', // ou o selector que lá tiveres
  standalone: true,
  imports: [CustomerDialog],
  templateUrl: './customer.html',
  styleUrl: './customer.css' // ou .scss
})
export class Customer implements OnInit {
  customers: CustomerModel[] = [];
  isModalOpen: boolean = false;
  selectedCustomer?: CustomerModel;

  openModal() { this.isModalOpen = true; this.selectedCustomer = undefined; }

  closeModal() { this.isModalOpen = false; }


  onCustomerAdded(newCustomer: CustomerModel) {
    this.loadCustomers();
    this.closeModal();
    this.cdr.detectChanges(); 
  }


  constructor(
    private customerService: CustomerService,
    private cdr: ChangeDetectorRef 
  ) {}

  ngOnInit(): void {
    this.loadCustomers();
  }


  loadCustomers(): void {
    this.customerService.getCustomers().subscribe({
      next: (data) => {
        this.customers = data;
        this.cdr.detectChanges(); 
      },
      error: (erro) => {
        console.error('Ops! Erro ao ligar à base de dados:', erro);
      }
    });
  }

  editCustomer(customer: CustomerModel) {
    this.selectedCustomer = customer;
    this.isModalOpen = true;
  }

  deleteCustomer(id: number) {
    this.customerService.deleteCustomer(id).subscribe({
      next: () => {
        console.log('Cliente deletado com sucesso');
        this.loadCustomers();
        this.cdr.detectChanges();

      },
      error: (erro) => {
        console.error('Ops! Erro ao deletar cliente:', erro);
      }
    });
  }
 }
