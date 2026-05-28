import { Component, input, output, signal, computed, effect } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-paginator',
  imports: [FormsModule],
  templateUrl: './paginator.component.html',
  styleUrl: './paginator.component.scss',
})
/**
 * Pagination controls with page size selector and previous/next navigation.
 * Synchronizes internal state with parent via input/output signals.
 */
export class PaginatorComponent {
  /** Total number of filtered results */
  readonly total = input.required<number>();
  /** Number of items per page (default 5) */
  readonly pageSize = input<number>(5);
  /** Current page index from parent */
  readonly pageIndex = input<number>(0);

  /** Emits when the page size selection changes */
  readonly pageSizeChange = output<number>();
  /** Emits when the page index changes */
  readonly pageIndexChange = output<number>();

  /** Available page size options */
  protected readonly pageSizes = [5, 10, 20];

  /** Total number of pages based on total and page size */
  protected readonly totalPages = computed(() =>
    Math.max(1, Math.ceil(this.total() / this.pageSize()))
  );

  /** Internal page index, synced from the pageIndex input */
  protected readonly currentPage = signal(0);

  constructor() {
    effect(() => this.currentPage.set(this.pageIndex()));
  }

  /**
   * Handles page size change from the select dropdown.
   * Emits the new size and resets to page 0.
   * @param size - New page size value
   */
  protected onPageSizeChange(size: number): void {
    this.pageSizeChange.emit(size);
    this.currentPage.set(0);
    this.pageIndexChange.emit(0);
  }

  /** Navigates to the previous page (if not on first page) */
  protected previous(): void {
    const prev = Math.max(0, this.currentPage() - 1);
    this.currentPage.set(prev);
    this.pageIndexChange.emit(prev);
  }

  /** Navigates to the next page (if not on last page) */
  protected next(): void {
    const next = Math.min(this.totalPages() - 1, this.currentPage() + 1);
    this.currentPage.set(next);
    this.pageIndexChange.emit(next);
  }
}
