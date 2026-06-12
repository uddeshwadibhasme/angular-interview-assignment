import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './step2.component.html'
})
export class Step2Component implements OnInit {

  fb = inject(FormBuilder);
  http = inject(HttpClient);
  router = inject(Router);

  form: any;
  fields: any[] = [];

  ngOnInit() {

this.http.get<any[]>('/checkout-form.json')
      .subscribe({
        next: (fields) => {

          console.log('FIELDS:', fields);

          this.fields = fields;

          const group: any = {};

          fields.forEach(f => {
            group[f.key] = [
              '',
              f.validators?.includes('required')
                ? Validators.required
                : []
            ];
          });

          this.form = this.fb.group(group);

          console.log('FORM CREATED:', this.form.value);
        },
        error: (err) => {
          console.error('JSON LOAD ERROR:', err);
        }
      });
  }

  next() {
    if (!this.form || this.form.invalid) return;

    console.log(this.form.value);

    this.router.navigate(['/shop/checkout/step/3']);
  }
}