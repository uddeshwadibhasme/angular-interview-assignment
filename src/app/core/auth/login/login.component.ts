import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  inject
} from '@angular/core';

import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { AuthService } from '../auth.service';

import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
  changeDetection:
    ChangeDetectionStrategy.OnPush
})
export class LoginComponent {

  /*
   OnPush is used because this component
   relies on reactive form state and auth
   updates only, reducing unnecessary
   change detection cycles.
  */

  private fb = inject(FormBuilder);
  private router = inject(Router);
  private auth =
    inject(AuthService);

  loading = false;

  error = '';

  form = this.fb.group({
    email: [
      '',
      [
        Validators.required,
        Validators.email
      ]
    ],
    password: [
      '',
      Validators.required
    ]
  });

  submit() {

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading = true;
    this.error = '';

    const { email, password } =
      this.form.getRawValue();

    this.auth.login(email!, password!)
      .subscribe({
        next: (user) => {
          this.loading = false;
          const payload = {
            id: user.id,
            email: user.email,
            role: user.role
          };

          const token = btoa(JSON.stringify(payload));
          localStorage.setItem('token', token);
          localStorage.setItem('user', JSON.stringify(payload));
          if (user.role === 'admin') {
            this.router.navigate(['/admin']);
          } else {
            this.router.navigate(['/shop']);
          }
        },
        error: (err) => {
          this.loading = false;
          this.error = err.message;
        }
      });
  }


}