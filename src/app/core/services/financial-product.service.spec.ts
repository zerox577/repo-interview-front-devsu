import { TestBed } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';
import { FinancialProductService } from './financial-product.service';
import { FinancialProduct } from '../models/financial-product.model';

describe('FinancialProductService', () => {
  let service: FinancialProductService;
  let httpMock: HttpTestingController;

  const mockProduct: FinancialProduct = {
    id: 'test-01',
    name: 'Test Product',
    description: 'Test description for product',
    logo: 'https://example.com/logo.png',
    date_release: '2025-01-01',
    date_revision: '2026-01-01',
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    });
    service = TestBed.inject(FinancialProductService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should get all products', () => {
    service.getAll().subscribe((products) => {
      expect(products).toEqual([mockProduct]);
    });

    const req = httpMock.expectOne('http://localhost:3002/bp/products');
    expect(req.request.method).toBe('GET');
    req.flush([mockProduct]);
  });

  it('should get product by id', () => {
    service.getById('test-01').subscribe((product) => {
      expect(product).toEqual(mockProduct);
    });

    const req = httpMock.expectOne('http://localhost:3002/bp/products/test-01');
    expect(req.request.method).toBe('GET');
    req.flush(mockProduct);
  });

  it('should create a product', () => {
    service.create(mockProduct).subscribe((product) => {
      expect(product).toEqual(mockProduct);
    });

    const req = httpMock.expectOne('http://localhost:3002/bp/products');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(mockProduct);
    req.flush(mockProduct);
  });

  it('should update a product', () => {
    const update = { name: 'Updated' };
    service.update('test-01', update).subscribe((product) => {
      expect(product).toEqual({ ...mockProduct, ...update });
    });

    const req = httpMock.expectOne('http://localhost:3002/bp/products/test-01');
    expect(req.request.method).toBe('PUT');
    expect(req.request.body).toEqual(update);
    req.flush({ ...mockProduct, ...update });
  });

  it('should delete a product', () => {
    service.delete('test-01').subscribe();

    const req = httpMock.expectOne('http://localhost:3002/bp/products/test-01');
    expect(req.request.method).toBe('DELETE');
    req.flush(null);
  });

  it('should verify product id', () => {
    service.verifyId('test-01').subscribe((exists) => {
      expect(exists).toBe(true);
    });

    const req = httpMock.expectOne('http://localhost:3002/bp/products/verification/test-01');
    expect(req.request.method).toBe('GET');
    req.flush(true);
  });

  it('should handle HTTP error', () => {
    service.getAll().subscribe({
      next: () => expect(true).toBe(false),
      error: (err) => {
        expect(err.message).toBeTruthy();
      },
    });

    const req = httpMock.expectOne('http://localhost:3002/bp/products');
    req.flush('Server Error', { status: 500, statusText: 'Server Error' });
  });
});
