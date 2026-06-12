import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  imports:[RouterLink],
  templateUrl: './product-detail.component.html'
})
export class ProductDetailComponent {

  cartService = inject(CartService);
  route = inject(ActivatedRoute);

  product = this.route.snapshot.data['product'];

  message = '';

  addToCart() {
    this.cartService.addToCart(this.product);

    this.message = '✅ Added to cart successfully!';
    
    setTimeout(() => {
      this.message = '';
    }, 2000);
  }
}