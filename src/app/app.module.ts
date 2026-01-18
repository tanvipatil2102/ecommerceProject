import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { NavbarComponent } from './shared/components/navbar/navbar.component';
import { SignUpComponent } from './shared/components/sign-up/sign-up.component';
import { HomeComponent } from './shared/components/home/home.component';
import { ContactComponent } from './shared/components/contact/contact.component';
import { AboutComponent } from './shared/components/about/about.component';

import {HTTP_INTERCEPTORS, HttpClientModule} from '@angular/common/http'
import { MaterialModule } from './shared/material/material/material.module';
import { FormsModule } from '@angular/forms';
import { ProductComponent } from './shared/components/product/product.component';
import { AuthInterceptor } from './shared/services/auth.interceptor';
import { SingleProdComponent } from './shared/components/single-prod/single-prod.component';

@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    SignUpComponent,
    HomeComponent,
    ContactComponent,
    AboutComponent,
    ProductComponent,
    SingleProdComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    HttpClientModule,
    MaterialModule,
    FormsModule
  ],
  providers: [
  { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true }
  ]
,
  bootstrap: [AppComponent]
})
export class AppModule { }
