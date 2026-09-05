import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  styleUrl: './login.scss',
  template: `
    <main class="login-card">
      <div class="login-header">
        <h2>System Login</h2>
        <p>Sign in to manage your training account.</p>
      </div>
      <form (ngSubmit)="onLogin()">
        <div class="form-group">
          <label for="username">Username</label>
          <input id="username" class="form-input" type="text" [(ngModel)]="credentials.username" name="username" required />
        </div>
        <div class="form-group">
          <label for="password">Password</label>
          <input id="password" class="form-input" type="password" [(ngModel)]="credentials.password" name="password" required />
        </div>
        @if (errorMessage) {
          <p class="error-alert">{{ errorMessage }}</p>
        }
        <button class="btn-submit" type="submit">Log In</button>
      </form>
      <p class="register-prompt">New to TMS? <a routerLink="/register">Create an account</a></p>
    </main>
  `
})
export class LoginComponent {
  private authService = inject(AuthService);
  private router = inject(Router);

  credentials = {
    username: 'admin',
    password: 'Password123!'
  };

  errorMessage = '';

  async onLogin() {
    try {
      this.errorMessage = '';
      await this.authService.login(this.credentials);
      
      // when Login is clicked, navigate to Instructor Dashboard
      this.router.navigate(['/instructor-dashboard']);
    } catch (error) {
      console.error('Login failed', error);
      this.errorMessage = 'Login failed. Please check your credentials.';
    }
  }
}