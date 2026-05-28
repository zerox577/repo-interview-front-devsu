import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { FinancialProduct } from '../../core/models/financial-product.model';
import { FinancialProductService } from '../../core/services/financial-product.service';

@Component({
  selector: 'app-product-form',
  imports: [FormsModule],
  templateUrl: './product-form.component.html',
  styleUrl: './product-form.component.scss',
})
/**
 * Create / Edit form for financial products.
 * Detects mode from route param `id`:
 *  - present → edit mode (loads existing product)
 *  - absent  → create mode (empty form)
 * Provides client-side validation and submits via the API service.
 */
export class ProductFormComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly service = inject(FinancialProductService);

  /** Whether the form is in edit mode */
  protected readonly isEdit = signal(false);
  /** Whether product data is being loaded from API (edit mode only) */
  protected readonly loading = signal(false);
  /** Whether the form is currently submitting */
  protected readonly submitting = signal(false);
  /** Last submission error message, or null */
  protected readonly error = signal<string | null>(null);

  /** Form field signals bound via ngModel */
  protected readonly id = signal('');
  protected readonly name = signal('');
  protected readonly description = signal('');
  protected readonly logo = signal('');
  protected readonly dateRelease = signal<Date | null>(null);
  protected readonly dateRevision = signal<Date | null>(null);

  /** Whether the entered ID already exists in the backend */
  protected readonly idExists = signal(false);
  /** Whether the ID field has been touched by the user */
  protected readonly idTouched = signal(false);
  /** Whether the date release field has been touched by the user */
  protected readonly dateReleaseTouched = signal(false);

  /** Predefined logo options for the select dropdown */
  protected readonly logoOptions = [
    { name: 'Visa Classic', url: 'https://www.visa.com.co/dam/VCOM/regional/lac/SPA/Default/Pay%20With%20Visa/Find%20a%20Card/Credit%20cards/Classic/visa_classic_card_400x225.jpg' },
    { name: 'Visa Gold', url: 'https://www.visa.com.co/dam/VCOM/regional/lac/SPA/Default/Pay%20With%20Visa/Find%20a%20Card/Credit%20cards/Gold/visa_gold_card_400x225.jpg' },
    { name: 'Visa Platinum', url: 'https://www.visa.com.co/dam/VCOM/regional/lac/SPA/Default/Pay%20With%20Visa/Tarjetas/visa-platinum-400x225.jpg' },
    { name: 'Visa Signature', url: 'https://www.visa.com.ec/dam/VCOM/regional/lac/SPA/Default/Pay%20With%20Visa/Tarjetas/visa-signature-400x225.jpg' },
    { name: 'Visa Infinite', url: 'https://www.visa.com.co/dam/VCOM/regional/lac/SPA/Default/Pay%20With%20Visa/Tarjetas/visa-infinite-400x225.jpg' },
  ];

  /**
   * On init, checks route for an `id` param to determine edit vs create mode.
   * In edit mode, triggers loadProduct to fetch existing data.
   */
  ngOnInit(): void {
    const productId = this.route.snapshot.paramMap.get('id');
    if (productId) {
      this.isEdit.set(true);
      this.loadProduct(productId);
    }
  }

  /**
   * Loads an existing product by ID and populates all form fields.
   * @param id - Product identifier to fetch
   * Called from: ngOnInit (edit mode)
   */
  private loadProduct(id: string): void {
    this.loading.set(true);
    this.service.getById(id).subscribe({
      next: (product) => {
        this.id.set(product.id);
        this.name.set(product.name);
        this.description.set(product.description);
        this.logo.set(product.logo);
        this.dateRelease.set(new Date(product.date_release));
        this.dateRevision.set(new Date(product.date_revision));
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set(err.message);
        this.loading.set(false);
      },
    });
  }

  /**
   * Handles ID field value changes: marks as touched, verifies uniqueness with backend,
   * and auto-updates the revision date.
   * Called from: template (ngModelChange on ID input)
   */
  protected onIdChange(): void {
    this.idTouched.set(true);
    const value = this.id();
    if (value.length >= 3) {
      this.service.verifyId(value).subscribe({
        next: (exists) => this.idExists.set(exists),
      });
    } else {
      this.idExists.set(false);
    }
    this.updateRevisionDate();
  }

  /**
   * Formats the release date as a UTC YYYY-MM-DD string for the date input.
   * Returns empty string when no date is set.
   * Used by: template [ngModel] binding on the date input
   */
  protected get dateReleaseStr(): string {
    const d = this.dateRelease();
    if (!d) return '';
    return d.getUTCFullYear() + '-' + String(d.getUTCMonth() + 1).padStart(2, '0') + '-' + String(d.getUTCDate()).padStart(2, '0');
  }

  /**
   * Handles date input changes for the release date.
   * Parses the YYYY-MM-DD string, touches the field, and auto-updates the revision date.
   * @param value - Raw date string from input (YYYY-MM-DD)
   * Called from: template (ngModelChange on date input)
   */
  protected onDateReleaseInput(value: string): void {
    this.dateRelease.set(value ? parseDate(value) : null);
    this.dateReleaseTouched.set(true);
    this.updateRevisionDate();
  }

  /**
   * Handles the release date change event, updating the revision date.
   * Called from: template (ngModelChange on date input) — separate from onDateReleaseInput
   */
  protected onDateReleaseChange(): void {
    this.updateRevisionDate();
  }

  /**
   * Automatically sets the revision date to one year after the release date.
   * Clears revision date when release date is null.
   * Called from: onIdChange, onDateReleaseInput, onDateReleaseChange
   */
  private updateRevisionDate(): void {
    const release = this.dateRelease();
    if (release) {
      const date = new Date(release);
      date.setFullYear(date.getFullYear() + 1);
      this.dateRevision.set(date);
    } else {
      this.dateRevision.set(null);
    }
  }

  /**
   * Validates the ID field.
   * Returns null if valid, or an error message string.
   * Rules: 3-10 characters, must not already exist (create mode only).
   * Used by: template (conditional error display)
   */
  protected get idError(): string | null {
    const value = this.id();
    if (!value) return null;
    if (value.length < 3 || value.length > 10) return 'ID no válido!';
    if (this.idExists() && !this.isEdit()) return 'ID no válido!';
    return null;
  }

  /**
   * Validates the name field.
   * Returns null if valid, or an error message string.
   * Rules: required, 5-100 characters.
   * Used by: template (conditional error display)
   */
  protected get nameError(): string | null {
    const value = this.name();
    if (!value) return 'Este campo es requerido!';
    if (value.length < 5 || value.length > 100) return 'Nombre no válido!';
    return null;
  }

  /**
   * Validates the description field.
   * Returns null if valid, or an error message string.
   * Rules: required, 10-200 characters.
   * Used by: template (conditional error display)
   */
  protected get descriptionError(): string | null {
    const value = this.description();
    if (!value) return 'Este campo es requerido!';
    if (value.length < 10 || value.length > 200) return 'Descripción no válida!';
    return null;
  }

  /**
   * Validates the logo field.
   * Returns null if valid, or an error message string.
   * Rules: required (non-empty).
   * Used by: template (conditional error display)
   */
  protected get logoError(): string | null {
    if (!this.logo()) return 'Este campo es requerido!';
    return null;
  }

  /**
   * Validates the release date field.
   * Returns null if valid, or an error message string.
   * Rules:
   *  - required
   *  - create mode: must be today or later (UTC comparison)
   *  - edit mode: no date validation (allows past dates on existing products)
   * Used by: template (conditional error display)
   */
  protected get dateReleaseError(): string | null {
    const value = this.dateRelease();
    if (!value) return 'Este campo es requerido!';
    if (!this.isEdit()) {
      const today = new Date();
      const todayUTC = new Date(Date.UTC(today.getFullYear(), today.getMonth(), today.getDate()));
      if (value < todayUTC) return 'Fecha debe ser igual o mayor a hoy!';
    }
    return null;
  }

  /**
   * Formats the revision date as a UTC YYYY-MM-DD string.
   * Returns empty string when no date is set.
   * Used by: template [ngModel] binding on the revision date input
   */
  protected get dateRevisionStr(): string {
    const d = this.dateRevision();
    if (!d) return '';
    return d.getUTCFullYear() + '-' + String(d.getUTCMonth() + 1).padStart(2, '0') + '-' + String(d.getUTCDate()).padStart(2, '0');
  }

  /**
   * Handles date input changes for the revision date.
   * Parses the YYYY-MM-DD string into a Date object.
   * @param value - Raw date string from input (YYYY-MM-DD)
   * Called from: template (ngModelChange on revision date input)
   */
  protected onDateRevisionInput(value: string): void {
    this.dateRevision.set(value ? parseDate(value) : null);
  }

  /**
   * Validates the revision date field.
   * Returns null if set, or an error message if empty.
   * Used by: template (conditional error display)
   */
  protected get dateRevisionError(): string | null {
    const value = this.dateRevision();
    if (!value) return 'Este campo es requerido!';
    return null;
  }

  /**
   * Computes overall form validity.
   * - Edit mode: only checks all fields are non-empty (existing data may have past dates / short names)
   * - Create mode: runs all validation getters
   * Used by: template ([disabled] on submit button)
   */
  protected get isValid(): boolean {
    if (this.isEdit()) {
      return (
        !!this.id() &&
        !!this.name() &&
        !!this.description() &&
        !!this.logo() &&
        !!this.dateRelease() &&
        !!this.dateRevision()
      );
    }
    return (
      !this.idError &&
      !this.nameError &&
      !this.descriptionError &&
      !this.logoError &&
      !this.dateReleaseError &&
      !this.dateRevisionError
    );
  }

  /**
   * Submits the form: builds a FinancialProduct payload and sends it via the API.
   * Uses create or update depending on isEdit mode.
   * On success navigates to home; on failure sets the error signal.
   * Called from: template (ngSubmit on form)
   */
  protected onSubmit(): void {
    if (!this.isValid) return;

    this.submitting.set(true);
    this.error.set(null);

    const product: FinancialProduct = {
      id: this.id() || 'tjr-crd',
      name: this.name(),
      description: this.description(),
      logo: this.logo(),
      date_release: this.dateReleaseStr,
      date_revision: this.dateRevisionStr,
    };

    const request = this.isEdit()
      ? this.service.update(product.id, product)
      : this.service.create(product);

    request.subscribe({
      next: () => this.router.navigate(['/']),
      error: (err) => {
        this.error.set(err.message);
        this.submitting.set(false);
      },
    });
  }

  /**
   * Resets all form fields, validation state, and error to initial values.
   * Called from: template (reset button click, create mode)
   */
  protected onReset(): void {
    this.id.set('');
    this.name.set('');
    this.description.set('');
    this.logo.set('');
    this.dateRelease.set(null);
    this.dateRevision.set(null);
    this.dateReleaseTouched.set(false);
    this.idExists.set(false);
    this.idTouched.set(false);
    this.error.set(null);
  }

  /**
   * Navigates back to the home page.
   * Called from: template (back button and reset button in edit mode)
   */
  protected goBack(): void {
    this.router.navigate(['/']);
  }
}

/**
 * Parses a YYYY-MM-DD string into a UTC Date object.
 * Uses manual component extraction to avoid browser-dependent ISO parsing.
 * @param value - Date string in YYYY-MM-DD format
 * @returns Date at UTC midnight of the given day
 */
function parseDate(value: string): Date {
  const [y, m, d] = value.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d));
}
