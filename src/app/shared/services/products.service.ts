import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Product } from '../models/product';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {

  token : string | null = localStorage.getItem('token')
  BASE_URL : string = environment.baseUrl;
  header = new HttpHeaders({
    Authorisation : `Bearer ${this.token}`
  })

  constructor(
    private _http : HttpClient
  ) { }

  fetchAllProducts(): Observable<any>{
    return this._http.get(`${this.BASE_URL}/api/products`) 
  }

  getSingleProd(id : string): Observable<any>{
    return this._http.get(`${this.BASE_URL}/api/products/${id}`) 
  }
}
