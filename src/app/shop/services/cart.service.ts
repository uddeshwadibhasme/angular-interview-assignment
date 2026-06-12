import { computed, Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  cartItems = signal<any[]>([]);

  cartCount = computed(() =>
    this.cartItems().reduce((sum, item) => sum + item.qty, 0)
  );

  constructor() {
    this.loadFromStorage();
  }

  private saveToStorage() {
    localStorage.setItem(
      'cart',
      JSON.stringify(this.cartItems())
    );
  }

  private loadFromStorage() {
    const data = localStorage.getItem('cart');
    if (data) {
      this.cartItems.set(JSON.parse(data));
    }
  }

  addToCart(product: any) {

    const items = this.cartItems();
    const existing = items.find(p => p.id === product.id);

    if (existing) {
      existing.qty += 1;
      this.cartItems.set([...items]);
    } else {
      this.cartItems.set([
        ...items,
        { ...product, qty: 1 }
      ]);
    }
  }

  removeFromCart(id: number) {
    this.cartItems.set(this.cartItems().filter(p => p.id !== id));
  }

  updateQty(id: number, qty: number) {
    const items = this.cartItems().map(item =>
      item.id === id ? { ...item, qty } : item
    );

    this.cartItems.set(items);
  }

  clearCart() {
    this.cartItems.set([]);
    this.saveToStorage();
  }
}