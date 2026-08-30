import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  template: `
    <section>
      <h2>404 — Page introuvable</h2>
      <p>La page demandée n'existe pas.</p>
      <a routerLink="/products">Retour à la boutique</a>
    </section>
  `,
  styles: [`section { text-align: center; padding: 4rem 1rem; }`],
})
export class NotFound {}