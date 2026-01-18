import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './shared/components/home/home.component';
import { AboutComponent } from './shared/components/about/about.component';
import { ProductComponent } from './shared/components/product/product.component';
import { SignUpComponent } from './shared/components/sign-up/sign-up.component';
import { AuthGaurd } from './shared/services/auth.gaurd';
import { SingleProdComponent } from './shared/components/single-prod/single-prod.component';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'sign-up',
    pathMatch: 'full'
  },
  {
    path: 'home',
    component: HomeComponent,
    canActivate: [AuthGaurd]
  },
  {
    path: 'home/:prodId',
    component: SingleProdComponent
  },
  {
    path: 'about',
    component: AboutComponent,
    canActivate: [AuthGaurd]
  },
  {
    path: 'products',
    component: ProductComponent,
    canActivate: [AuthGaurd]
  },
  {
    path: 'products/:prodId',
    component: SingleProdComponent
  },
  {
    path: 'sign-up',
    component: SignUpComponent
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
