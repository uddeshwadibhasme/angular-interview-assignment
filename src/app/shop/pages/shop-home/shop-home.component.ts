import { Component, inject, signal, OnInit } from '@angular/core';
import { ProductService } from '../../../core/services/product.service';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  imports: [RouterLink],
  templateUrl: './shop-home.component.html'
})
export class ShopHomeComponent implements OnInit {

  productService = inject(ProductService);

  ngOnInit() {
    this.loadProducts();
  }

  loadProducts() {
    this.productService.getProducts(30, 0)
      .subscribe((res: any) => {
        this.productService.products.set(res.products);
      });
  }
}