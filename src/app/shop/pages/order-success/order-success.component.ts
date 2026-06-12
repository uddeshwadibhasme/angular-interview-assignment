import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { RouterLink } from '@angular/router';
@Component({
  standalone: true,
  imports:[RouterLink],
  templateUrl: './order-success.component.html'
})
export class OrderSuccessComponent {

  private router = inject(Router);

  ngOnInit() {

    history.pushState(null, '', location.href);
    window.onpopstate = () => {
      this.router.navigate(['/shop']);
    };
  }
}