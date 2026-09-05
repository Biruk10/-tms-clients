import { Component, inject, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { EnrollmentStore } from './Store/enrollment.store';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `<router-outlet></router-outlet>`
})
export class AppComponent implements OnInit {
  private store = inject(EnrollmentStore);

  ngOnInit() {
    // Real-time updates for enrollment data
    this.store.listenForLiveUpdates(); 
  }
}