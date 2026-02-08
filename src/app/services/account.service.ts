import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment'
import { Observable } from 'rxjs';
import { Account } from '../models/account.interface';

@Injectable({
  providedIn: 'root'
})
export class AccountService {

  private apiUrl: string;

  constructor(private readonly http: HttpClient) {
    this.apiUrl = environment.apiUrl;
  }

  createAccount(account: Account): Observable<any> {
    return this.http.post(`${this.apiUrl}/accounts`, account, {
      observe: 'response'
    });
  }

  getAccountByCustomerId(customerId: string):Observable<any> {
    return this.http.get(`${this.apiUrl}/accounts?customerId=${customerId}`, {
      observe: 'response'
    })
  }
}
