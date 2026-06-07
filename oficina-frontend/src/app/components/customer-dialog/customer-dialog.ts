import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CustomerService } from '../../services/customer';
import { Customer } from '../../models/customer.model';
import { OnChanges } from '@angular/core';

@Component({
  selector: 'app-customer-dialog',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './customer-dialog.html',
  styleUrl: './customer-dialog.css',
})
export class CustomerDialog implements OnChanges {

  @Output() closeModal = new EventEmitter<void>();
  @Output() customerAdded = new EventEmitter<Customer>();
  @Input() customerToEdit?: Customer;

  ngOnChanges() {
    if (this.customerToEdit != null) {
      this.newCustomer = { ...this.customerToEdit };
    }else {
      this.newCustomer = {
        id: 0,
        name: '',
        phone: '',
        email: '',
        createdAt: new Date().toISOString()
      };
    }
  }


  constructor(private customerService: CustomerService) {}

  newCustomer: Customer = {
    id: 0,
    name: '',
    phone: '',
    email: '',
    createdAt: new Date().toISOString()
  };

  close() {
    this.closeModal.emit();
  }

  saveCustomer() {
    if( this.newCustomer.id == 0) {
      this.customerService.addCustomer(this.newCustomer).subscribe({
      next: (data) => {
        console.log('Cliente adicionado com sucesso:', data);
        this.customerAdded.emit(data); 
        this.close();
      },
      error: (erro) => {
        console.error('Ops! Erro ao adicionar cliente:', erro);
      }
    });
    } else {
      this.customerService.editCustomer(this.newCustomer.id, this.newCustomer).subscribe({
        next: (data) => {
          console.log('Cliente editado com sucesso:', data);
          this.customerAdded.emit(data); 
          this.close();
        },
        error: (erro) => {
          console.error('Ops! Erro ao editar cliente:', erro);
        }
      });
    }
  }

}
