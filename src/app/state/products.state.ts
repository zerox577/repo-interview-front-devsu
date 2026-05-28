import { Injectable, inject, signal, computed } from '@angular/core';
import { FinancialProduct } from '../core/models/financial-product.model';
import { FinancialProductService } from '../core/services/financial-product.service';

/**
 * Reactive application state for financial products.
 * Uses Signals for immutable state management and computed derivations.
 * Injected as a root-level singleton via `providedIn: 'root'`.
 */
@Injectable({ providedIn: 'root' })
export class ProductsState {
  private readonly service = inject(FinancialProductService);

  /** All products loaded from the backend */
  readonly products = signal<FinancialProduct[]>([]);
  /** Whether a network request is in progress */
  readonly loading = signal(false);
  /** Last error message, or null */
  readonly error = signal<string | null>(null);
  /** Current search query string */
  readonly query = signal('');
  /** Number of items per page */
  readonly pageSize = signal(5);
  /** Zero-based current page index */
  readonly pageIndex = signal(0);

  /** Products filtered by query (matches name or description, case-insensitive) */
  readonly filteredProducts = computed(() => {
    const products = this.products();
    if (!Array.isArray(products)) return [];
    const q = this.query().toLowerCase();
    if (!q) return products;
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q),
    );
  });

  /** Products slice for the current page */
  readonly paginatedProducts = computed(() => {
    const start = this.pageIndex() * this.pageSize();
    return this.filteredProducts().slice(start, start + this.pageSize());
  });

  /** Total count of products matching the current filter */
  readonly totalFiltered = computed(() => this.filteredProducts().length);

  /**
   * Loads all products from the backend.
   * Sets loading(true) before the request and loading(false) on completion.
   * Used by: HomeComponent.ngOnInit(), create/update success callbacks
   */
  load(): void {
    this.loading.set(true);
    this.error.set(null);
    this.service.getAll().subscribe({
      next: (products) => {
        this.products.set(products);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set(err.message);
        this.loading.set(false);
      },
    });
  }

  /**
   * Creates a new product via the API, then reloads the full list.
   * @param product - Product data to create
   * Used by: ProductFormComponent.onSubmit() (create mode)
   */
  create(product: FinancialProduct): void {
    this.loading.set(true);
    this.error.set(null);
    this.service.create(product).subscribe({
      next: () => this.load(),
      error: (err) => {
        this.error.set(err.message);
        this.loading.set(false);
      },
    });
  }

  /**
   * Updates an existing product via the API, then reloads the full list.
   * @param id - Product identifier
   * @param product - Partial product data to update
   * Used by: ProductFormComponent.onSubmit() (edit mode)
   */
  update(id: string, product: Partial<FinancialProduct>): void {
    this.loading.set(true);
    this.error.set(null);
    this.service.update(id, product).subscribe({
      next: () => this.load(),
      error: (err) => {
        this.error.set(err.message);
        this.loading.set(false);
      },
    });
  }

  /**
   * Deletes a product via the API, then reloads the full list.
   * @param id - Product identifier to delete
   * Used by: HomeComponent.onDeleteConfirm()
   */
  delete(id: string): void {
    this.loading.set(true);
    this.error.set(null);
    this.service.delete(id).subscribe({
      next: () => this.load(),
      error: (err) => {
        this.error.set(err.message);
        this.loading.set(false);
      },
    });
  }

  /**
   * Delegates ID uniqueness check to the service layer.
   * @param id - Product identifier to verify
   * @returns Observable emitting true if ID is taken
   * Used by: ProductFormComponent.onIdChange()
   */
  verifyId(id: string) {
    return this.service.verifyId(id);
  }

  /**
   * Updates the search query and resets pagination to page 0.
   * @param q - Search string
   * Used by: HomeComponent.onSearch()
   */
  setQuery(q: string): void {
    this.query.set(q);
    this.pageIndex.set(0);
  }

  /**
   * Updates the page size and resets pagination to page 0.
   * @param size - New page size value
   * Used by: HomeComponent.onPageSizeChange()
   */
  setPageSize(size: number): void {
    this.pageSize.set(size);
    this.pageIndex.set(0);
  }

  /**
   * Sets the current page index for pagination.
   * @param index - Zero-based page index
   * Used by: HomeComponent.onPageIndexChange()
   */
  setPageIndex(index: number): void {
    this.pageIndex.set(index);
  }
}
