import { Injectable, computed, signal } from '@angular/core';
import { User } from '../../shared/models/user.model';
import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';
import { delay, map, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);
  constructor() {
    console.log(this.isAuthenticated());
    this.restoreSession();
  }

  currentUser = signal<User | null>(null);

  role = computed(() => {
    return this.currentUser()?.role ?? null;
  });

  isAuthenticated = computed(() => {
    return !!this.currentUser();
  });

  login(email: string, password: string) {
    return this.http.get<User[]>('users.json').pipe(
      delay(600),
      map(users => {
        const user = users.find(
          u => u.email === email && u.password === password
        );

        if (!user) {
          throw new Error('Invalid credentials');
        }

        const token = this.generateToken(user);

        sessionStorage.setItem('token', token);

        this.currentUser.set(user);

        return user;
      })
    );
  }

  generateToken(user: any): string {
    return btoa(
      JSON.stringify({
        id: user.id,
        email: user.email,
        role: user.role,
        exp: Date.now() + 86400000
      })
    );
  }

  decodeToken(token: string) {
    return JSON.parse(atob(token));
  }

  restoreSession() {

    const token =
      sessionStorage.getItem('token');

    if (!token) return;

    const payload =
      this.decodeToken(token);

    this.currentUser.set({
      id: payload.id,
      email: payload.email,
      role: payload.role
    } as any);
  }

  logout() {

    sessionStorage.clear();
    localStorage.removeItem('token');
    localStorage.removeItem('user');

    this.currentUser.set(null);
  }
}
