import { Injectable, signal, computed } from '@angular/core';
import { Product } from '../models/product';
import { CartItem } from '../models/cart-item';

@Injectable({ providedIn: 'root' })
export class CartService {
  private _items = signal<CartItem[]>([]);

  readonly items = this._items.asReadonly();

  readonly totalItems = computed(() =>
    this._items().reduce((acc, i) => acc + i.quantity, 0)
  );

  readonly totalPrice = computed(() =>
    this._items().reduce((acc, i) => acc + this.unitPrice(i.product) * i.quantity, 0)
  );

  readonly isEmpty = computed(() => this._items().length === 0);

  unitPrice(product: Product): number {
    return product.discount
      ? Math.round(product.price * (1 - product.discount / 100))
      : product.price;
  }

  add(product: Product): void {
    this._items.update(items => {
      const existing = items.find(i => i.product.id === product.id);
      if (existing) {
        return items.map(i =>
          i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...items, { product, quantity: 1 }];
    });
  }

  remove(productId: number): void {
    this._items.update(items => items.filter(i => i.product.id !== productId));
  }

  updateQuantity(productId: number, quantity: number): void {
    if (quantity <= 0) {
      this.remove(productId);
      return;
    }
    this._items.update(items =>
      items.map(i => (i.product.id === productId ? { ...i, quantity } : i))
    );
  }

  clear(): void {
    this._items.set([]);
  }
}