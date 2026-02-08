import { Component } from '@angular/core';
import { CreateUserComponent } from '../../components/create-user/create-user.component';
import { CreateAccountComponent } from '../../components/create-account/create-account.component';
import { AccountService } from '../../services/account.service';
import { CustomerResponse } from '../../models/customer-response.interface';
import { CustomerService } from '../../services/customer.service';
import { ToastrService } from 'ngx-toastr';
import { FormAccountComponent } from '../../components/form-account/form-account.component';

@Component({
  selector: 'app-home',
  imports: [CreateUserComponent, CreateAccountComponent, FormAccountComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {

  isUser: boolean = false;
  isAccount: boolean = false;
  isFormAccount: boolean = false;

  customers: CustomerResponse[] = [];

  constructor(
    private readonly accountService: AccountService,
    private readonly customerService: CustomerService,
    private readonly toastrService: ToastrService,
  ) {}

  createUser() {
    this.isUser = !this.isUser;
    this.isFormAccount = false;
  }

  createAccount() {
    this.isAccount = !this.isAccount;
  }

  refreshUsers() {
    this.customerService.getUsers().subscribe({
      next: (res) => {
        this.customers = res.body;
      },
      error: (error) => {
        this.toastrService.error('Ocurrió un error inesperado en el servidor', 'Error');
      }
    });
  }

  getAccount() {
    this.isFormAccount = !this.isFormAccount;
    this.isUser = false;
  }
}
