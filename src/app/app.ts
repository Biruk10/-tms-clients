import { Component, inject, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { EnrollmentStore } from './Store/enrollment.store';
import { AuthService } from './services/auth'; 

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <div style="padding: 20px; font-family: sans-serif;">
      <h2>Handshake Test</h2>
      
      <button (click)="onLogin()" style="padding: 10px 20px; cursor: pointer;">
        Test Login Handshake
      </button>

      @if (authService.currentUser(); as user) {
        <div style="margin-top: 15px; color: green;">
          <p>✅ Logged in successfully!</p>
          <p><strong>Name:</strong> {{ user.displayName }}</p>
          <p><strong>Role:</strong> {{ user.role }}</p>
        </div>
      }

      <hr style="margin: 20px 0;" />
      <router-outlet></router-outlet>
    </div>
  `
})
export class AppComponent implements OnInit {
  private store = inject(EnrollmentStore);
  public authService = inject(AuthService);

  async onLogin() {
    try {
      await this.authService.login({ username: 'admin', password: 'Password123!' });
      console.log('Login successful');
    } catch (error) {
      console.error('Login failed', error);
    }
  }

  ngOnInit() {
    // SignalR Hub 
    // this.store.listenForLiveUpdates(); 
  }
}