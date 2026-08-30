import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-error-message',
  imports: [],
  template: `
    <div class="error">
      <p>{{ message() }}</p>
      @if (retryable()) {
        <button (click)="retry.emit()">Réessayer</button>
      }
    </div>
  `,
  styles: [`
    .error { background:#fdecea; color:#c0392b; padding:1rem; border-radius:8px; margin:1rem 0; }
    .error p { margin: 0 0 .5rem; }
    button { cursor:pointer; padding:.35rem .8rem; }
  `],
})
export class ErrorMessage {
  message = input.required<string>();
  retryable = input(true);
  retry = output<void>();
}