import { Component, input } from '@angular/core';

@Component({
  selector: 'app-loader',
  imports: [],
  template: `
    <div class="loader">
      <span class="spinner"></span>
      <span>{{ message() }}</span>
    </div>
  `,
  styles: [`
    .loader { display: flex; align-items: center; gap: .6rem; padding: 1.5rem; color: #666; }
    .spinner {
      width: 18px; height: 18px; border: 2px solid #ddd; border-top-color: #1976d2;
      border-radius: 50%; animation: spin .7s linear infinite;
    }
    @keyframes spin { to { transform: rotate(360deg); } }
  `],
})
export class Loader {
  message = input('Chargement...');
}