import { Component, input, output, computed, inject } from '@angular/core';
import { CurrencyPipe, TitleCasePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Product } from '../../../core/models/product';
import { CartService } from '../../../core/services/cart.service';
import { DiscountPipe } from '../../../shared/pipes/discount';
import { TruncatePipe } from '../../../shared/pipes/truncate';
import { OutOfStockDirective } from '../../../shared/directives/out-of-stock';
import { HighlightDirective } from '../../../shared/directives/highlight';
import { IfStockDirective } from '../../../shared/directives/if-stock';

@Component({
  selector: 'app-product-card',
  imports: [
    RouterLink,
    CurrencyPipe,
    TitleCasePipe,
    DiscountPipe,
    TruncatePipe,
    OutOfStockDirective,
    HighlightDirective,
    IfStockDirective,
  ],
  templateUrl: './product-card.html',
  styleUrl: './product-card.scss',
})
export class ProductCard {
  private cart = inject(CartService);

  product = input.required<Product>();
  added = output<Product>();

  isAvailable = computed(() => this.product().stock > 0);
  hasDiscount = computed(() => !!this.product().discount);
  finalPrice = computed(() => this.cart.unitPrice(this.product()));

  addToCart(): void {
    if (!this.isAvailable()) return;
    this.cart.add(this.product());
    this.added.emit(this.product());
  }
}