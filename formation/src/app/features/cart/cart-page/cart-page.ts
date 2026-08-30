import { Component, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartService } from '../../../core/services/cart.service';
import { CartLine } from '../cart-line/cart-line';

@Component({
  selector: 'app-cart-page',
  imports: [RouterLink, CartLine, CurrencyPipe],
  templateUrl: './cart-page.html',
  styleUrl: './cart-page.scss',
})
export class CartPage {
  private cart = inject(CartService);

  readonly items = this.cart.items;
  readonly totalItems = this.cart.totalItems;
  readonly totalPrice = this.cart.totalPrice;
  readonly isEmpty = this.cart.isEmpty;

  onQuantityChanged(e: { id: number; quantity: number }): void {
    this.cart.updateQuantity(e.id, e.quantity);
  }

  onRemoved(id: number): void {
    this.cart.remove(id);
  }

  clear(): void {
    this.cart.clear();
  }
}