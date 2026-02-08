import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Customer } from '../models/customer-interface';
import { environment } from '../../environments/environment'
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CustomerService {

  private apiUrl: string;

  constructor(private readonly http: HttpClient) {
    this.apiUrl = environment.apiUrl;
  }

  createCustomer(customer: Customer):Observable<any> {
    return this.http.post<Customer>(`${this.apiUrl}/customers`, customer, {
      observe: 'response'
    })
  }

  getUsers(): Observable<any> {
    return this.http.get(`${this.apiUrl}/customers`, {
      observe: 'response'
    })
  }
}
