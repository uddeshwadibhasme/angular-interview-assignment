export interface Order {
  id: number;
  customerName: string;
  products: string[];
  total: number;
  status: 'Pending' | 'Confirmed' | 'Cancelled';
  date: string;
}