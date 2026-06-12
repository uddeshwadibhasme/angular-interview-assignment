import { Component, inject, computed } from '@angular/core';
import { CartService } from '../../../services/cart.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
@Component({
  standalone: true,
  imports:[CommonModule],
  templateUrl: './step1.component.html'
})
export class Step1Component {

  cartService = inject(CartService);
  router = inject(Router);

  cartItems = this.cartService.cartItems;

  taxRate = 0.18;

  subtotal = computed(() =>
    this.cartItems().reduce(
      (sum, i) => sum + i.price * i.qty,
      0
    )
  );

  tax = computed(() =>
    this.subtotal() * this.taxRate
  );

  total = computed(() =>
    this.subtotal() + this.tax()
  );

  goNext() {
    this.router.navigate(['/shop/checkout/step/2']);
  }

  trackById(index: number, item: any) {
  return item.id;
}
}