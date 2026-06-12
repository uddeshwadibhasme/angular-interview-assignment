import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../core/auth/auth.service';
import { Router } from '@angular/router';
import { CartService } from '../../../shop/services/cart.service';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule,RouterLink],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent {

  private auth = inject(AuthService);
  private router = inject(Router);
  cartService = inject(CartService);
  isLoggedIn() {
  return !!localStorage.getItem('token');
}

  logout() {
    this.auth.logout();   // clear token/user
    this.router.navigate(['/login']); // redirect
  }

}
