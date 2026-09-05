import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService, RegisterRequest } from '../../services/auth';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, RouterLink],
  styleUrl: './register.scss',
  template: `
    <main class="register-card">
      <div class="register-header">
        <h2>Create your account</h2>
        <p>Choose the role that matches how you use TMS.</p>
      </div>
      <form (ngSubmit)="onRegister()">
        <div class="form-group">
          <label for="displayName">Full name</label>
          <input id="displayName" class="form-input" type="text" [(ngModel)]="registration.displayName" name="displayName" required />
        </div>
        <div class="form-group">
          <label for="registerUsername">Username</label>
          <input id="registerUsername" class="form-input" type="text" [(ngModel)]="registration.username" name="username" required />
        </div>
        <div class="form-group">
          <label for="registerPassword">Password</label>
          <input id="registerPassword" class="form-input" type="password" [(ngModel)]="registration.password" name="password" minlength="8" required />
        </div>
        <fieldset class="role-group">
          <legend>Account role</legend>
          <label><input type="radio" [(ngModel)]="registration.role" name="role" value="Student" /> Student</label>
          <label><input type="radio" [(ngModel)]="registration.role" name="role" value="Instructor" /> Instructor</label>
        </fieldset>
        @if (errorMessage) {
          <p class="error-alert">{{ errorMessage }}</p>
        }
        <button class="btn-submit" type="submit">Register</button>
      </form>
      <p class="login-prompt">Already registered? <a routerLink="/login">Back to login</a></p>
    </main>
  `
})
export class RegisterComponent {
  private authService = inject(AuthService);
  private router = inject(Router);

  registration: RegisterRequest = {
    displayName: '',
    username: '',
    password: '',
    role: 'Student'
  };

  errorMessage = '';

  async onRegister() {
    try {
      this.errorMessage = '';
      await this.authService.register(this.registration);
      await this.router.navigate([
        this.registration.role === 'Student' ? '/student-dashboard' : '/instructor-dashboard'
      ]);
    } catch (error) {
      console.error('Registration failed', error);
      this.errorMessage = 'Registration failed. Please try a different username.';
    }
  }
}