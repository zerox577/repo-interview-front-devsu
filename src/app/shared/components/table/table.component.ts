import { Component, input, TemplateRef } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { TooltipDirective } from '../../directives/tooltip.directive';
import { DateFormatPipe } from '../../pipes/date-format.pipe';
import { FinancialProduct } from '../../../core/models/financial-product.model';

/** Describes a single column in the data table */
export interface ColumnConfig {
  /** The FinancialProduct field this column displays */
  key: keyof FinancialProduct;
  /** Column header label */
  label: string;
  /** How to render cell content: plain text, image, or formatted date */
  type: 'text' | 'image' | 'date';
  /** Optional tooltip text shown on header hover */
  tooltip?: string;
}

@Component({
  selector: 'app-table',
  imports: [NgTemplateOutlet, TooltipDirective, DateFormatPipe],
  templateUrl: './table.component.html',
  styleUrl: './table.component.scss',
})
/**
 * Generic data table for displaying financial products.
 * Supports dynamic columns (text, image, date types), tooltips on headers,
 * and an optional actions column via a TemplateRef.
 */
export class TableComponent {
  /** Column definitions */
  readonly columns = input.required<ColumnConfig[]>();
  /** Product data rows */
  readonly data = input.required<FinancialProduct[]>();
  /** Optional template for an actions column (e.g. context menu) */
  readonly actionsTemplate = input<TemplateRef<{ $implicit: FinancialProduct }>>();
}
