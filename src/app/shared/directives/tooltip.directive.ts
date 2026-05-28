import { Directive, ElementRef, HostListener, Input, inject } from '@angular/core';

@Directive({
  selector: '[appTooltip]',
})
/**
 * Structural directive that shows a floating tooltip on mouseenter and hides it on mouseleave.
 * The tooltip is positioned below the host element and styled inline.
 *
 * Usage: `<span appTooltip="Tooltip text">Hover me</span>`
 */
export class TooltipDirective {
  /** Tooltip text content to display */
  @Input({ required: true }) appTooltip = '';

  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);
  private tooltipEl: HTMLDivElement | null = null;

  /**
   * Creates and positions the tooltip element, appending it to the document body.
   * Positioned 4px below the host element's bottom edge.
   */
  @HostListener('mouseenter')
  onMouseEnter(): void {
    const rect = this.el.nativeElement.getBoundingClientRect();
    const tooltip = document.createElement('div');
    tooltip.className = 'app-tooltip';
    tooltip.textContent = this.appTooltip;
    tooltip.style.cssText = `
      position: fixed; top: ${rect.bottom + 4}px; left: ${rect.left}px;
      background: #333; color: #fff; padding: 4px 8px; border-radius: 4px;
      font-size: 12px; white-space: nowrap; z-index: 1000;
      pointer-events: none;
    `;
    document.body.appendChild(tooltip);
    this.tooltipEl = tooltip;
  }

  /** Removes the tooltip element from the DOM */
  @HostListener('mouseleave')
  onMouseLeave(): void {
    this.tooltipEl?.remove();
    this.tooltipEl = null;
  }
}
