import { Component, computed, inject } from '@angular/core';
import { ProductService } from '../../core/services/product.service';
import { OrderService } from '../../core/services/order.service';

@Component({
  selector: 'app-analytics',
  standalone: true,
  imports: [],
  templateUrl: './analytics.component.html',
  styleUrl: './analytics.component.scss'
})
export class AnalyticsComponent {
  productService = inject(ProductService);
  orderService = inject(OrderService);

  totalProducts = computed(() =>
    this.productService.products().length
  );

  totalOrders = computed(() =>
    this.orderService.orders().length
  );

  pendingOrders = computed(() =>
    this.orderService.orders().filter(o => o.status === 'Pending').length
  );

  confirmedOrders = computed(() =>
    this.orderService.orders().filter(o => o.status === 'Confirmed').length
  );

  cancelledOrders = computed(() =>
    this.orderService.orders().filter(o => o.status === 'Cancelled').length
  );

  totalRevenue = computed(() =>
    this.orderService.orders().reduce((sum, o) => sum + o.total, 0)
  );

}
