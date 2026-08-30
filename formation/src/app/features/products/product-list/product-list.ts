import { Component, inject, signal, computed } from '@angular/core';
import { ProductService } from '../../../core/services/product.service';
import { ProductCard } from '../product-card/product-card';
import { Product } from '../../../core/models/product';

@Component({
  selector: 'app-product-list',
  imports: [ProductCard],
  templateUrl: './product-list.html',
  styleUrl: './product-list.scss',
})
export class ProductList {
  private service = inject(ProductService);

  readonly categories = this.service.categories;

  search = signal('');
  selectedCategory = signal('');
  sort = signal<'none' | 'asc' | 'desc'>('none');
  lastAdded = signal<string | null>(null);

  visibleProducts = computed(() => {
    const term = this.search().toLowerCase().trim();
    const cat = this.selectedCategory();

    let list = this.service.products().filter(p => {
      const matchName = p.name.toLowerCase().includes(term);
      const matchCat = !cat || p.category === cat;
      return matchName && matchCat;
    });

    const order = this.sort();
    if (order === 'asc') list = [...list].sort((a, b) => a.price - b.price);
    if (order === 'desc') list = [...list].sort((a, b) => b.price - a.price);

    return list;
  });

  resultCount = computed(() => this.visibleProducts().length);

  onSearch(e: Event): void {
    this.search.set((e.target as HTMLInputElement).value);
  }

  onCategory(e: Event): void {
    this.selectedCategory.set((e.target as HTMLSelectElement).value);
  }

  onSort(e: Event): void {
    this.sort.set((e.target as HTMLSelectElement).value as 'none' | 'asc' | 'desc');
  }

  onAdded(p: Product): void {
    this.lastAdded.set(p.name);
    setTimeout(() => this.lastAdded.set(null), 2000);
  }

  reset(): void {
    this.search.set('');
    this.selectedCategory.set('');
    this.sort.set('none');
  }
}