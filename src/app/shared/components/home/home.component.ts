import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { ProductsService } from '../../services/products.service';
import { Product } from '../../models/product';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {

  caurosolData !: Array<Product>
  getProductsArray !: Array<Product> 
  @ViewChild('slider') slider!: ElementRef;
  
  stars = [1, 2, 3, 4, 5];

  constructor(
    private _productService : ProductsService
  ) { }

  ngOnInit(): void {
    (this._productService.fetchAllProducts().subscribe(res => {
      this.getProductsArray = res
      this.caurosolData = this.getProductsArray.splice(0, 5)
    }));
    
  }

scrollRight() {
  const item = this.slider.nativeElement.querySelector('.product');
  if (item) {
    this.slider.nativeElement.scrollLeft += item.offsetWidth;
  }
}

scrollLeft() {
  const item = this.slider.nativeElement.querySelector('.product');
  if (item) {
    this.slider.nativeElement.scrollLeft -= item.offsetWidth;
  }
}
}
