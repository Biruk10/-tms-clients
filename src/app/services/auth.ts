import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../environments/environment.development';

export interface TmsUser {
  displayName: string;
  role: string;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface RegisterRequest extends LoginRequest {
  displayName: string;
  role: 'Student' | 'Instructor';
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);
  currentUser = signal<TmsUser | null>(null);
  private readonly baseUrl = `${environment.apiUrl}/courses`;

  hasRole(role: string): boolean {
    const user = this.currentUser();
    return user?.role === role || user?.role === 'Admin';
  }

  async login(credentials: LoginRequest) {
    await firstValueFrom(
      this.http.post<void>('/api/v1/auth/login', credentials)
    );

    const user = await firstValueFrom(
      this.http.get<TmsUser>('/api/v1/auth/me')
    );

    this.currentUser.set(user);
  }

  async register(credentials: RegisterRequest) {
    const user = await firstValueFrom(
      this.http.post<TmsUser>('/api/v1/auth/register', credentials)
    );

    this.currentUser.set(user);
  }
}