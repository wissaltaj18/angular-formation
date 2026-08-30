import { Component, input, output, computed, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { CartItem } from '../../../core/models/cart-item';
import { CartService } from '../../../core/services/cart.service';

@Component({
  selector: 'app-cart-line',
  imports: [CurrencyPipe],
  templateUrl: './cart-line.html',
  styleUrl: './cart-line.scss',
})
export class CartLine {
  private cart = inject(CartService);

  item = input.required<CartItem>();
  quantityChanged = output<{ id: number; quantity: number }>();
  removed = output<number>();

  unitPrice = computed(() => this.cart.unitPrice(this.item().product));
  lineTotal = computed(() => this.unitPrice() * this.item().quantity);

  increase(): void {
    this.quantityChanged.emit({ id: this.item().product.id, quantity: this.item().quantity + 1 });
  }

  decrease(): void {
    this.quantityChanged.emit({ id: this.item().product.id, quantity: this.item().quantity - 1 });
  }

  remove(): void {
    this.removed.emit(this.item().product.id);
  }
}