import { Component, input, output } from '@angular/core';
import { FinancialProduct } from '../../core/models/financial-product.model';

@Component({
  selector: 'app-product-delete',
  templateUrl: './product-delete.component.html',
  styleUrl: './product-delete.component.scss',
})
export class ProductDeleteComponent {
  readonly product = input.required<FinancialProduct>();
  readonly confirm = output<void>();
  readonly cancel = output<void>();
}
