import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { Ilogin, IsignUp } from '../models/login';
import { Observable, of } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  BASE_URL : string = environment.authUrl;

  constructor(
    private _http : HttpClient
  ) { }

  logIn(loginObj : Ilogin): Observable<any>{
    return this._http.post(`${this.BASE_URL}/api/auth/login`, loginObj)
  }

  signUp(signUpObj : IsignUp): Observable<any>{
    return this._http.post(`${this.BASE_URL}/api/auth/register`, signUpObj)
  }

  saveToken(token : string){
    return localStorage.setItem('token', token)
  }

  saveUserRole(userRole: string){
    return localStorage.setItem('userRole', userRole)
  }

  getToken(){
    return !!localStorage.getItem('token')
  }

  getUserRole(){
    return localStorage.getItem('userRole')
  }
}
