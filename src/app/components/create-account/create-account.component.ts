import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CustomerService } from '../../services/customer.service';
import { ToastrService } from 'ngx-toastr';
import { CustomerResponse } from '../../models/customer-response.interface';
import { AccountService } from '../../services/account.service';
import { Account } from '../../models/account.interface';

@Component({
  selector: 'app-create-account',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './create-account.component.html',
  styleUrl: './create-account.component.scss'
})
export class CreateAccountComponent implements OnInit {

  form!: FormGroup<{
    customer: FormControl<string>;
    status: FormControl<string>;
  }>;

  submitted = false;

  @Input() customers: CustomerResponse[] = [];

  constructor(
    private readonly fb: FormBuilder,
    private readonly customerService: CustomerService,
    private readonly toastrService: ToastrService,
    private readonly accountService: AccountService
  ) {
    this.form = this.fb.nonNullable.group({
      customer: ['', [Validators.required]],
      status: ['', [Validators.required]],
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
    const data: Account = {
      customerId: Number(form.customer),
      status: form.status || ''
    }
    this.accountService.createAccount(data).subscribe({
      next: (res) => {
        if(res.body.response) {
          this.toastrService.success('Cuenta creada correctamente', '¡Excelente!');
          this.form.reset();
        }
      },
      error: (err) => {
        this.toastrService.error('Ocurrió un error inesperado en el servidor', 'Error');
      }
    })
  }
}
