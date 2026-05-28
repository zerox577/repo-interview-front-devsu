import { Component, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-search-box',
  imports: [FormsModule],
  templateUrl: './search-box.component.html',
  styleUrl: './search-box.component.scss',
})
/**
 * Reusable search input component.
 * Emits the current query string on every input event.
 */
export class SearchBoxComponent {
  /** Internal query signal, bound to the input via ngModel */
  protected readonly query = signal('');

  /** Emits the current search string on each keystroke */
  readonly search = output<string>();

  /** Propagates the current query value upward */
  protected onInput(): void {
    this.search.emit(this.query());
  }
}
