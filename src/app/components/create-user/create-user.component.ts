import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { AbstractControl, FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { DocumentType } from '../../utils/enums/document-type';
import { Customer } from '../../models/customer-interface';
import { CustomerService } from '../../services/customer.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-create-user',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './create-user.component.html',
  styleUrl: './create-user.component.scss'
})
export class CreateUserComponent {


  form!: FormGroup<{
    documentType: FormControl<string>;
    documentNumber: FormControl<string>;
    fullName: FormControl<string>;
    email: FormControl<string>;
  }>;

  submitted = false;

  constructor(
    private readonly fb: FormBuilder,
    private readonly customerService: CustomerService,
    private readonly toastrService: ToastrService
  ) {
    this.form = this.fb.nonNullable.group({
      documentType: ['', [Validators.required]],
      documentNumber: ['', [Validators.required, this.noBlankValidator]],
      fullName: [''],
      email: ['', [Validators.required, Validators.email, this.noBlankValidator]],
    });
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitted = true;
    const form = this.form.value;
    const data: Customer = {
      documentType: form.documentType || '',
      documentNumber: form.documentNumber || '',
      fullName: form.fullName || '',
      email: form.email || ''
    }
    this.customerService.createCustomer(data).subscribe({
      next: (res) => {
        if (res.status === 200) {
          this.toastrService.success('El cliente ha sido registrado con éxito', '¡Excelente!');
          this.form.reset();
        }
      },
      error: (err) => {
        if (err.status === 400) {
          const mensaje = err.error?.error || 'Los datos son inválidos';
          this.toastrService.error(mensaje, 'Error de validación');
        } else {
          this.toastrService.error('Ocurrió un error inesperado en el servidor', 'Error');
        }
      }
    })
  }

  private noBlankValidator(control: AbstractControl) {
    const value = (control.value ?? '').toString();
    return value.trim().length === 0 ? { blank: true } : null;
  }

}
