import { Directive, TemplateRef, ViewContainerRef, inject, input, effect } from '@angular/core';

@Directive({ selector: '[appIfStock]' })
export class IfStockDirective {
  private templateRef = inject(TemplateRef<unknown>);
  private viewContainer = inject(ViewContainerRef);

  stock = input.required<number>({ alias: 'appIfStock' });
  minimum = input(1, { alias: 'appIfStockMinimum' });

  private visible = false;

  constructor() {
    effect(() => {
      const shouldShow = this.stock() >= this.minimum();
      if (shouldShow && !this.visible) {
        this.viewContainer.createEmbeddedView(this.templateRef);
        this.visible = true;
      } else if (!shouldShow && this.visible) {
        this.viewContainer.clear();
        this.visible = false;
      }
    });
  }
}