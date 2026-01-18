import { Component, OnInit } from '@angular/core';
import { ProductsService } from '../../services/products.service';
import { Product } from '../../models/product';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-single-prod',
  templateUrl: './single-prod.component.html',
  styleUrls: ['./single-prod.component.scss']
})
export class SingleProdComponent implements OnInit {

  prodId !: string;
  getProdObj !: Product;
  constructor(
    private _productService : ProductsService,
    private _routes : ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.prodId = this._routes.snapshot.params['prodId']
    if(this.prodId){
      this._productService.getSingleProd(this.prodId)
          .subscribe({
            next: res => {
              this.getProdObj = res
            },
            error: err => {
              console.log(err);
              
            }
          })
    }
  }

}
