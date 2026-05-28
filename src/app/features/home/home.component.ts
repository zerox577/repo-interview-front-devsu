import { Component, inject, OnInit, signal } from '@angular/core';
import { Router } from '@angular/router';
import { FinancialProduct } from '../../core/models/financial-product.model';
import { ProductsState } from '../../state/products.state';
import { SearchBoxComponent } from '../../shared/components/search-box/search-box.component';
import { TableComponent } from '../../shared/components/table/table.component';
import type { ColumnConfig } from '../../shared/components/table/table.component';
import { PaginatorComponent } from '../../shared/components/paginator/paginator.component';
import { ContextMenuComponent } from './context-menu/context-menu.component';
import { ProductDeleteComponent } from '../product-delete/product-delete.component';

@Component({
  selector: 'app-home',
  imports: [
    SearchBoxComponent,
    TableComponent,
    PaginatorComponent,
    ContextMenuComponent,
    ProductDeleteComponent,
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
/**
 * Main page component: displays a searchable, paginated table of financial products.
 * Acts as a container orchestrating search-box, table, paginator, context-menu, and delete modal.
 */
export class HomeComponent implements OnInit {
  private readonly state = inject(ProductsState);
  private readonly router = inject(Router);

  /** Column definitions for the data table */
  protected readonly columns: ColumnConfig[] = [
    { key: 'logo', label: 'Logo', type: 'image' },
    { key: 'name', label: 'Nombre del producto', type: 'text' },
    {
      key: 'description',
      label: 'Descripción',
      type: 'text',
      tooltip: 'Descripción breve del producto financiero',
    },
    {
      key: 'date_release',
      label: 'Fecha de liberación',
      type: 'date',
      tooltip: 'Fecha de lanzamiento del producto',
    },
    {
      key: 'date_revision',
      label: 'Fecha de reestructuración',
      type: 'date',
      tooltip: 'Fecha de revisión de términos',
    },
  ];

  /** Reactive signals exposed from ProductsState */
  protected readonly products = this.state.paginatedProducts;
  protected readonly total = this.state.totalFiltered;
  protected readonly loading = this.state.loading;
  protected readonly error = this.state.error;
  protected readonly pageSize = this.state.pageSize;
  protected readonly pageIndex = this.state.pageIndex;

  /** Product selected for deletion, or null */
  protected readonly productToDelete = signal<FinancialProduct | null>(null);

  /** Initializes by triggering the first products load */
  ngOnInit(): void {
    this.state.load();
  }

  /**
   * Handles search query from search-box component.
   * @param query - Search text entered by user
   */
  protected onSearch(query: string): void {
    this.state.setQuery(query);
  }

  /**
   * Handles page size changes from paginator.
   * @param size - New items-per-page value
   */
  protected onPageSizeChange(size: number): void {
    this.state.setPageSize(size);
  }

  /**
   * Handles page index changes from paginator.
   * @param index - Zero-based page number
   */
  protected onPageIndexChange(index: number): void {
    this.state.setPageIndex(index);
  }

  /** Navigates to the product creation form */
  protected onAdd(): void {
    this.router.navigate(['/product/new']);
  }

  /**
   * Navigates to the product edit form.
   * @param product - The product to edit
   */
  protected onEdit(product: FinancialProduct): void {
    this.router.navigate(['/product', product.id, 'edit']);
  }

  /**
   * Sets the product targeted for deletion, opening the delete confirmation modal.
   * @param product - The product to delete
   */
  protected onDeleteRequest(product: FinancialProduct): void {
    this.productToDelete.set(product);
  }

  /** Confirms deletion: calls state.delete and closes the modal */
  protected onDeleteConfirm(): void {
    const product = this.productToDelete();
    if (product) {
      this.state.delete(product.id);
      this.productToDelete.set(null);
    }
  }

  /** Cancels deletion and closes the modal without action */
  protected onDeleteCancel(): void {
    this.productToDelete.set(null);
  }
}
