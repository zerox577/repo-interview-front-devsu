import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { FinancialProduct } from '../models/financial-product.model';
import { API_BASE_URL } from '../constants/api.constants';
import { endpoints } from '../constants/endpoints.constants';

@Injectable({ providedIn: 'root' })
export class FinancialProductService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = API_BASE_URL;
  private readonly endpoints = endpoints;

  /**
   * Fetches all financial products from the backend.
   * Used by: ProductsState.load()
   */
  getAll(): Observable<FinancialProduct[]> {
    return this.http.get<FinancialProduct[]>(`${this.baseUrl}${this.endpoints.products}`)
      .pipe(catchError(this.handleError));
  }

  /**
   * Fetches a single product by its ID.
   * @param id - Product identifier
   * Used by: ProductFormComponent.loadProduct()
   */
  getById(id: string): Observable<FinancialProduct> {
    return this.http.get<FinancialProduct>(`${this.baseUrl}${this.endpoints.getById(id)}`)
      .pipe(catchError(this.handleError));
  }

  /**
   * Creates a new financial product.
   * @param product - The product data to persist
   * Used by: ProductsState.create()
   */
  create(product: FinancialProduct): Observable<FinancialProduct> {
    return this.http.post<FinancialProduct>(`${this.baseUrl}${this.endpoints.products}`, product)
      .pipe(catchError(this.handleError));
  }

  /**
   * Updates an existing financial product.
   * @param id - Product identifier
   * @param product - Partial product data to update
   * Used by: ProductsState.update()
   */
  update(id: string, product: Partial<FinancialProduct>): Observable<FinancialProduct> {
    return this.http.put<FinancialProduct>(`${this.baseUrl}${this.endpoints.update(id)}`, product)
      .pipe(catchError(this.handleError));
  }

  /**
   * Deletes a financial product by ID.
   * @param id - Product identifier to remove
   * Used by: ProductsState.delete()
   */
  delete(id: string): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}${this.endpoints.delete(id)}`)
      .pipe(catchError(this.handleError));
  }

  /**
   * Checks whether a product ID already exists in the backend.
   * @param id - Product identifier to verify
   * @returns Observable<boolean> - true if ID is taken
   * Used by: ProductsState.verifyId(), ProductFormComponent.onIdChange()
   */
  verifyId(id: string): Observable<boolean> {
    return this.http.get<boolean>(`${this.baseUrl}${this.endpoints.verifyId(id)}`)
      .pipe(catchError(this.handleError));
  }

  /**
   * Transforms an HTTP error into a user-friendly Error object.
   * @param error - The HTTP error response
   * @throws Error with extracted message
   */
  private handleError(error: HttpErrorResponse): Observable<never> {
    const message = error.error?.message ?? error.message ?? 'Error inesperado';
    return throwError(() => new Error(message));
  }
}
