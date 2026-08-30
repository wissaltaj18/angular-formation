import { Component, inject, input, computed, effect } from '@angular/core';
import { CurrencyPipe, TitleCasePipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { ProductService } from '../../../core/services/product.service';
import { CartService } from '../../../core/services/cart.service';
import { DiscountPipe } from '../../../shared/pipes/discount';
import { ErrorMessage } from '../../../shared/components/error-message/error-message';

@Component({
  selector: 'app-product-detail',
  imports: [RouterLink, CurrencyPipe, TitleCasePipe, DiscountPipe, ErrorMessage],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.scss',
})
export class ProductDetail {
  private service = inject(ProductService);
  private cart = inject(CartService);
  private router = inject(Router);

  id = input.required<string>();

  product = computed(() => this.service.getById(Number(this.id())));
  isAvailable = computed(() => (this.product()?.stock ?? 0) > 0);

  constructor() {
    effect(() => {
      if (this.id() && !this.product()) {
        console.warn('Produit introuvable, redirection.');
      }
    });
  }

  addToCart(): void {
    const p = this.product();
    if (p && this.isAvailable()) this.cart.add(p);
  }

  back(): void {
    this.router.navigate(['/products']);
  }
}