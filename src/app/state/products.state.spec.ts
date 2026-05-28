import { TestBed } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';
import { ProductsState } from './products.state';
import { FinancialProduct } from '../core/models/financial-product.model';

describe('ProductsState', () => {
  let state: ProductsState;
  let httpMock: HttpTestingController;

  const mockProducts: FinancialProduct[] = [
    {
      id: 'trj-crd',
      name: 'Tarjeta de Crédito',
      description: 'Tarjeta de consumo',
      logo: 'https://example.com/logo.png',
      date_release: '2023-02-01',
      date_revision: '2024-02-01',
    },
    {
      id: 'trj-deb',
      name: 'Tarjeta de Débito',
      description: 'Tarjeta de ahorros',
      logo: 'https://example.com/logo2.png',
      date_release: '2023-03-01',
      date_revision: '2024-03-01',
    },
  ];

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        ProductsState,
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    });
    state = TestBed.inject(ProductsState);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(state).toBeTruthy();
  });

  it('should have initial state', () => {
    expect(state['products']()).toEqual([]);
    expect(state['loading']()).toBe(false);
    expect(state['error']()).toBeNull();
    expect(state['query']()).toBe('');
    expect(state['pageSize']()).toBe(5);
    expect(state['pageIndex']()).toBe(0);
  });

  it('should load products into state', () => {
    state['load']();

    const req = httpMock.expectOne('http://localhost:3002/bp/products');
    expect(req.request.method).toBe('GET');
    req.flush(mockProducts);

    expect(state['products']()).toEqual(mockProducts);
    expect(state['loading']()).toBe(false);
  });

  it('should set loading to true during load', () => {
    state['load']();

    expect(state['loading']()).toBe(true);

    const req = httpMock.expectOne('http://localhost:3002/bp/products');
    req.flush(mockProducts);

    expect(state['loading']()).toBe(false);
  });

  it('should set error on load failure', () => {
    state['load']();

    const req = httpMock.expectOne('http://localhost:3002/bp/products');
    req.flush('Error', { status: 500, statusText: 'Server Error' });

    expect(state['error']()).toBeTruthy();
    expect(state['loading']()).toBe(false);
  });

  it('should filter products by query', () => {
    state['products'].set(mockProducts);
    state['query'].set('crédito');

    const filtered = state['filteredProducts']();
    expect(filtered.length).toBe(1);
    expect(filtered[0].id).toBe('trj-crd');
  });

  it('should filter products by description field', () => {
    state['products'].set(mockProducts);
    state['query'].set('ahorros');

    const filtered = state['filteredProducts']();
    expect(filtered.length).toBe(1);
    expect(filtered[0].id).toBe('trj-deb');
  });

  it('should paginate products', () => {
    const manyProducts = Array.from({ length: 12 }, (_, i) => ({
      id: `prod-${String(i + 1).padStart(2, '0')}`,
      name: `Product ${i + 1}`,
      description: `Desc ${i + 1}`,
      logo: 'https://example.com/logo.png',
      date_release: '2025-01-01',
      date_revision: '2026-01-01',
    }));

    state['products'].set(manyProducts);
    state['pageSize'].set(5);
    state['pageIndex'].set(0);

    const page1 = state['paginatedProducts']();
    expect(page1.length).toBe(5);
    expect(page1[0].id).toBe('prod-01');

    state['pageIndex'].set(2);
    const page3 = state['paginatedProducts']();
    expect(page3.length).toBe(2);
    expect(page3[0].id).toBe('prod-11');
  });

  it('should set query', () => {
    state['setQuery']('test');
    expect(state['query']()).toBe('test');
    expect(state['pageIndex']()).toBe(0);
  });

  it('should set page size', () => {
    state['setPageSize'](10);
    expect(state['pageSize']()).toBe(10);
    expect(state['pageIndex']()).toBe(0);
  });

  it('should set page index', () => {
    state['setPageIndex'](2);
    expect(state['pageIndex']()).toBe(2);
  });

  it('should delete product via API and reload', () => {
    state['products'].set(mockProducts);
    state['delete']('trj-crd');

    const deleteReq = httpMock.expectOne('http://localhost:3002/bp/products/trj-crd');
    expect(deleteReq.request.method).toBe('DELETE');
    deleteReq.flush(null);

    const loadReq = httpMock.expectOne('http://localhost:3002/bp/products');
    loadReq.flush([mockProducts[1]]);

    expect(state['products']().length).toBe(1);
  });

  it('should compute totalFiltered', () => {
    state['products'].set(mockProducts);
    state['query'].set('');

    expect(state['totalFiltered']()).toBe(2);

    state['query'].set('nonexistent');
    expect(state['totalFiltered']()).toBe(0);
  });

  it('should create product via API and reload', () => {
    state['create'](mockProducts[0]);

    const createReq = httpMock.expectOne('http://localhost:3002/bp/products');
    expect(createReq.request.method).toBe('POST');
    createReq.flush(mockProducts[0]);

    const loadReq = httpMock.expectOne('http://localhost:3002/bp/products');
    loadReq.flush(mockProducts);

    expect(state['loading']()).toBe(false);
  });

  it('should set error on create failure', () => {
    state['create'](mockProducts[0]);

    const req = httpMock.expectOne('http://localhost:3002/bp/products');
    req.flush('Error', { status: 500, statusText: 'Server Error' });

    expect(state['error']()).toBeTruthy();
    expect(state['loading']()).toBe(false);
  });

  it('should update product via API and reload', () => {
    state['products'].set(mockProducts);
    state['update']('trj-crd', { name: 'Updated' });

    const updateReq = httpMock.expectOne('http://localhost:3002/bp/products/trj-crd');
    expect(updateReq.request.method).toBe('PUT');
    updateReq.flush({});

    const loadReq = httpMock.expectOne('http://localhost:3002/bp/products');
    loadReq.flush(mockProducts);

    expect(state['loading']()).toBe(false);
  });

  it('should set error on update failure', () => {
    state['update']('trj-crd', { name: 'Updated' });

    const req = httpMock.expectOne('http://localhost:3002/bp/products/trj-crd');
    req.flush('Error', { status: 500, statusText: 'Server Error' });

    expect(state['error']()).toBeTruthy();
    expect(state['loading']()).toBe(false);
  });

  it('should set error on delete failure', () => {
    state['delete']('trj-crd');

    const req = httpMock.expectOne('http://localhost:3002/bp/products/trj-crd');
    req.flush('Error', { status: 500, statusText: 'Server Error' });

    expect(state['error']()).toBeTruthy();
    expect(state['loading']()).toBe(false);
  });

  it('should verify product id via state', () => {
    state['verifyId']('test-01').subscribe((exists) => {
      expect(exists).toBe(true);
    });

    const req = httpMock.expectOne('http://localhost:3002/bp/products/verification/test-01');
    expect(req.request.method).toBe('GET');
    req.flush(true);
  });
  });
  