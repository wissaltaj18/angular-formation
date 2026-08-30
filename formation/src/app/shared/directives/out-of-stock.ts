import { Directive, ElementRef, inject, input, effect } from '@angular/core';

@Directive({ selector: '[appOutOfStock]' })
export class OutOfStockDirective {
  private el = inject(ElementRef<HTMLElement>);

  isOut = input.required<boolean>({ alias: 'appOutOfStock' });

  constructor() {
    effect(() => {
      const style = this.el.nativeElement.style;
      if (this.isOut()) {
        style.opacity = '0.5';
        style.filter = 'grayscale(80%)';
        style.cursor = 'not-allowed';
      } else {
        style.opacity = '';
        style.filter = '';
        style.cursor = '';
      }
    });
  }
}