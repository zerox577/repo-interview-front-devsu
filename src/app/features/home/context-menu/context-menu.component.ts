import { Component, input, output, HostListener, signal, inject, ElementRef } from '@angular/core';
import { FinancialProduct } from '../../../core/models/financial-product.model';

@Component({
  selector: 'app-context-menu',
  templateUrl: './context-menu.component.html',
  styleUrl: './context-menu.component.scss',
})
/**
 * Dropdown context menu for a product row.
 * Provides "Edit" and "Delete" actions. Closes on outside click via HostListener.
 */
export class ContextMenuComponent {
  /** The product this menu is attached to */
  readonly product = input.required<FinancialProduct>();

  /** Emits when the user selects "Edit" */
  readonly edit = output<FinancialProduct>();
  /** Emits when the user selects "Delete" */
  readonly delete = output<FinancialProduct>();

  /** Whether the dropdown is currently open */
  protected readonly open = signal(false);

  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);

  /**
   * Toggles the dropdown open/closed state.
   * Stops event propagation to prevent the document click listener from immediately closing it.
   * @param event - The mouse click event
   */
  protected toggle(event: MouseEvent): void {
    event.stopPropagation();
    this.open.update((v) => !v);
  }

  /** Emits the edit event with the current product and closes the menu */
  protected onEdit(): void {
    this.edit.emit(this.product());
    this.open.set(false);
  }

  /** Emits the delete event with the current product and closes the menu */
  protected onDelete(): void {
    this.delete.emit(this.product());
    this.open.set(false);
  }

  /** Closes the dropdown when clicking anywhere outside the component */
  @HostListener('document:click')
  onDocumentClick(): void {
    this.open.set(false);
  }
}
