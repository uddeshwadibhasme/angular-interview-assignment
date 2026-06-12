import { Injectable, signal } from '@angular/core';
import { Order } from '../../shared/models/order.model';

@Injectable({
  providedIn: 'root'
})
export class OrderService {

  orders = signal<Order[]>([
    {
      id: 1001,
      customerName: 'John Doe',
      products: ['iPhone'],
      total: 999,
      status: 'Pending',
      date: '2026-06-01'
    },
    {
      id: 1002,
      customerName: 'Jane Smith',
      products: ['Laptop', 'Mouse'],
      total: 1500,
      status: 'Confirmed',
      date: '2026-06-05'
    }
  ]);

}