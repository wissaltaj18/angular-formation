import { Injectable, signal, computed } from '@angular/core';
import { Product } from '../models/product';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private _products = signal<Product[]>([
    { id: 1, name: 'Clavier mécanique', price: 890, category: 'Périphériques', stock: 12, discount: 15, description: 'Clavier mécanique switches rouges, rétroéclairage RGB, format TKL.' },
    { id: 2, name: 'Souris ergonomique', price: 340, category: 'Périphériques', stock: 0, description: 'Souris verticale sans fil, réduit la tension du poignet sur longues sessions.' },
    { id: 3, name: 'Écran 27 pouces', price: 2450, category: 'Écrans', stock: 5, discount: 10, description: 'Dalle IPS 2560x1440, 165 Hz, compatible FreeSync.' },
    { id: 4, name: 'Écran portable 15"', price: 1290, category: 'Écrans', stock: 3, description: 'Écran USB-C nomade, idéal pour un second affichage en déplacement.' },
    { id: 5, name: 'Casque audio', price: 720, category: 'Audio', stock: 8, description: 'Casque circum-aural à réduction de bruit active, autonomie 30 h.' },
    { id: 6, name: 'Micro USB', price: 560, category: 'Audio', stock: 0, discount: 20, description: 'Micro cardioïde plug and play pour visioconférence et podcast.' },
    { id: 7, name: 'SSD 1 To', price: 680, category: 'Stockage', stock: 20, description: 'SSD NVMe PCIe 4.0, lecture jusqu\'à 5000 Mo/s.' },
    { id: 8, name: 'Disque externe 2 To', price: 950, category: 'Stockage', stock: 7, discount: 25, description: 'Disque externe USB 3.2, boîtier antichoc.' },
  ]);

  readonly products = this._products.asReadonly();

  readonly categories = computed(() =>
    [...new Set(this._products().map(p => p.category))].sort()
  );

  getById(id: number): Product | undefined {
    return this._products().find(p => p.id === id);
  }

  byCategory(category: string): Product[] {
    return this._products().filter(p => p.category === category);
  }
}