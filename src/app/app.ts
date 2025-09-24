import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from './core/api.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  template: `
    <main class="container">
      <h1>Survey MVP</h1>
      <button (click)="ping()">Ping Backend</button>
      <pre *ngIf="resp as r">{{ r | json }}</pre>
    </main>
  `,
  styleUrl: './app.scss',
})
export class App {
  resp: unknown;
  constructor(private api: ApiService) {}
  ping() {
    this.api.health().subscribe({
      next: (r) => (this.resp = r),
      error: (e) => (this.resp = e?.message ?? 'error'),
    });
  }
}
