import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CustomerService } from '../../services/customer.service';
import { ToastrService } from 'ngx-toastr';
import { AccountService } from '../../services/account.service';
import { CustomerResponse } from '../../models/customer-response.interface';
import { CommonModule } from '@angular/common';
import { AccountResponse } from '../../models/account-response.interface';

@Component({
  selector: 'app-form-account',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './form-account.component.html',
  styleUrl: './form-account.component.scss'
})
export class FormAccountComponent implements OnInit {

  form!: FormGroup<{
    customer: FormControl<string>;
  }>;

  submitted = false;

  customers: CustomerResponse[] = [];

  isData: boolean = false;

  accountsData: AccountResponse[] = [];

  constructor(
    private readonly fb: FormBuilder,
    private readonly customerService: CustomerService,
    private readonly toastrService: ToastrService,
    private readonly accountService: AccountService
  ) {
    this.form = this.fb.nonNullable.group({
      customer: ['', [Validators.required]]
    });
  }

  ngOnInit(): void {
    this.customerService.getUsers().subscribe({
      next: (res) => {
        this.customers = res.body;
      },
      error: (error) => {
        this.toastrService.error('Ocurrió un error inesperado en el servidor', 'Error');
      }
    });
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitted = true;
    const form = this.form.value;
    const customerId = form.customer || '';
    this.accountService.getAccountByCustomerId(customerId).subscribe({
      next: (res) => {
        this.isData = true;
        this.accountsData = res.body;
      },
      error: (err) => {
        this.toastrService.error('Ocurrió un error inesperado en el servidor', 'Error');
      }
    })
  }

}
