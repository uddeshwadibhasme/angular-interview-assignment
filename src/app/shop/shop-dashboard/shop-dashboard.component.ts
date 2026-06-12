import { Component, inject } from '@angular/core';
import { AuthService } from '../../core/auth/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-shop-dashboard',
  standalone: true,
  imports: [],
  templateUrl: './shop-dashboard.component.html',
  styleUrl: './shop-dashboard.component.scss'
})
export class ShopDashboardComponent {
  auth = inject(AuthService);
  router = inject(Router);

  logout() {

    this.auth.logout();

    this.router.navigate(['/login']);
  }
}
