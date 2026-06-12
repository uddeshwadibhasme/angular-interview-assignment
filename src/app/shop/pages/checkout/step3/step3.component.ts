import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CardInputComponent } from '../../../components/card-input/card-input.component';

@Component({
  standalone: true,
  imports: [ReactiveFormsModule, CardInputComponent],
  templateUrl: './step3.component.html'
})
export class Step3Component {

  fb = inject(FormBuilder);
  router = inject(Router);

  form = this.fb.group({
    card: ['', Validators.required],
    billingSameAsShipping: [true]
  });

  submit() {

    if (this.form.invalid) return;

    console.log('ORDER PLACED:', this.form.value);


    localStorage.removeItem('cart');

    this.router.navigate(['/shop/order-success']);
  }
}