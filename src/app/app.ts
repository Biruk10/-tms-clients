
import { Component, inject, OnInit,  } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {EnrollmentStore} from './Store/enrollment.store';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  template: `<router-outlet></router-outlet>`
})
export class AppComponent implements OnInit {
  private store = inject(EnrollmentStore);

  ngOnInit() {
    this.store.listenForLiveUpdates();
  } 
}
