import { Component, inject, computed } from '@angular/core';
import { CartService } from '../../services/cart.service';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
@Component({
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './cart.component.html'
})
export class CartComponent {

  cartService = inject(CartService);
  router = inject(Router);
  cartItems = this.cartService.cartItems;

  total = computed(() =>
    this.cartItems().reduce(
      (sum, item) => sum + item.price * item.qty,
      0
    )
  );

  remove(id: number) {
    this.cartService.removeFromCart(id);
  }

  updateQty(id: number, event: Event) {
    const qty = Number((event.target as HTMLInputElement).value);
    this.cartService.updateQty(id, qty);
  }

  trackById(index: number, item: any) {
    return item.id;
  }

  goNext() {
    this.router.navigate(['/shop/checkout/step/2']);
  }
}