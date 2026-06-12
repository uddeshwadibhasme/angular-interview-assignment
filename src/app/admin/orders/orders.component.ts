import { Component, computed, inject, signal } from '@angular/core';
import { OrderService } from '../../core/services/order.service';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [],
  templateUrl: './orders.component.html',
  styleUrl: './orders.component.scss'
})
export class OrdersComponent {
  orderService = inject(OrderService);
  startDate = signal('');
  endDate = signal('');
  selectedOrder = signal<any | null>(null);
  filteredOrders = computed(() => {

    let orders = this.orderService.orders();

    const status = this.selectedStatus();

    if (status !== 'All') {
      orders = orders.filter(
        order => order.status === status
      );
    }

    const start = this.startDate();
    const end = this.endDate();

    if (start) {
      orders = orders.filter(
        order => order.date >= start
      );
    }

    if (end) {
      orders = orders.filter(
        order => order.date <= end
      );
    }

    return orders;

  });

  selectedStatus = signal('All');


  onStatusChange(event: Event) {

    const value =
      (event.target as HTMLSelectElement).value;

    this.selectedStatus.set(value);

  }

  onStartDateChange(event: Event) {

    this.startDate.set(
      (event.target as HTMLInputElement).value
    );

  }

  onEndDateChange(event: Event) {

    this.endDate.set(
      (event.target as HTMLInputElement).value
    );

  }

  viewOrder(order: any) {
    console.log('Clicked Order:', order);
    this.selectedOrder.set(order);
  }

  updateStatus(event: Event) {

    const newStatus =
      (event.target as HTMLSelectElement).value;

    const order = this.selectedOrder();

    if (!order) return;

    const updatedOrder = {
      ...order,
      status: newStatus
    };


    const updatedOrders =
      this.orderService.orders().map(o =>
        o.id === order.id ? updatedOrder : o
      );

    this.orderService.orders.set(updatedOrders);


    this.selectedOrder.set(updatedOrder);
  }
}
