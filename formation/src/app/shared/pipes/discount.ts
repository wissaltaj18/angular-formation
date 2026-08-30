import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'discount' })
export class DiscountPipe implements PipeTransform {
  transform(price: number, percent?: number): number {
    if (!percent || percent <= 0) return price;
    return Math.round(price * (1 - percent / 100));
  }
}