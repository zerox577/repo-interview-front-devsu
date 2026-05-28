import { ComponentFixture, TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { provideRouter, Router } from '@angular/router';
import { HomeComponent } from './home.component';
import { ProductsState } from '../../state/products.state';
import { FinancialProduct } from '../../core/models/financial-product.model';

describe('HomeComponent', () => {
  let component: HomeComponent;
  let fixture: ComponentFixture<HomeComponent>;
  let stateMock: {
    paginatedProducts: ReturnType<typeof signal<FinancialProduct[]>>;
    totalFiltered: ReturnType<typeof signal<number>>;
    loading: ReturnType<typeof signal<boolean>>;
    error: ReturnType<typeof signal<string | null>>;
    pageSize: ReturnType<typeof signal<number>>;
    pageIndex: ReturnType<typeof signal<number>>;
    load: ReturnType<typeof vi.fn>;
    setQuery: ReturnType<typeof vi.fn>;
    setPageSize: ReturnType<typeof vi.fn>;
    setPageIndex: ReturnType<typeof vi.fn>;
    delete: ReturnType<typeof vi.fn>;
  };

  const mockProducts: FinancialProduct[] = [
    {
      id: 'trj-crd',
      name: 'Tarjeta de Crédito',
      description: 'Tarjeta de consumo',
      logo: 'https://example.com/logo.png',
      date_release: '2023-02-01',
      date_revision: '2024-02-01',
    },
  ];

  beforeEach(async () => {
    stateMock = {
      paginatedProducts: signal(mockProducts),
      totalFiltered: signal(1),
      loading: signal(false),
      error: signal(null),
      pageSize: signal(5),
      pageIndex: signal(0),
      load: vi.fn(),
      setQuery: vi.fn(),
      setPageSize: vi.fn(),
      setPageIndex: vi.fn(),
      delete: vi.fn(),
    };

    await TestBed.configureTestingModule({
      imports: [HomeComponent],
      providers: [
        provideRouter([]),
        { provide: ProductsState, useValue: stateMock },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(HomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load products on init', () => {
    expect(stateMock.load).toHaveBeenCalled();
  });

  it('should display products in table', () => {
    const table = fixture.nativeElement.querySelector('app-table');
    expect(table).toBeTruthy();
  });

  it('should display paginator', () => {
    const paginator = fixture.nativeElement.querySelector('app-paginator');
    expect(paginator).toBeTruthy();
  });

  it('should display search box', () => {
    const search = fixture.nativeElement.querySelector('app-search-box');
    expect(search).toBeTruthy();
  });

  it('should show loading indicator', () => {
    stateMock.loading.set(true);
    fixture.detectChanges();

    const loading = fixture.nativeElement.querySelector('.home__loading');
    expect(loading).toBeTruthy();
    expect(loading.textContent).toContain('Cargando');
  });

  it('should show error message', () => {
    stateMock.error.set('Error test');
    fixture.detectChanges();

    const error = fixture.nativeElement.querySelector('.home__error');
    expect(error).toBeTruthy();
    expect(error.textContent).toContain('Error test');
  });

  it('should call setQuery on search', () => {
    component['onSearch']('Tarjeta');
    expect(stateMock.setQuery).toHaveBeenCalledWith('Tarjeta');
  });

  it('should call setPageSize on page size change', () => {
    component['onPageSizeChange'](10);
    expect(stateMock.setPageSize).toHaveBeenCalledWith(10);
  });

  it('should call setPageIndex on page change', () => {
    component['onPageIndexChange'](1);
    expect(stateMock.setPageIndex).toHaveBeenCalledWith(1);
  });

  it('should call delete on delete confirm', () => {
    component['productToDelete'].set(mockProducts[0]);
    component['onDeleteConfirm']();
    expect(stateMock.delete).toHaveBeenCalledWith('trj-crd');
    expect(component['productToDelete']()).toBeNull();
  });

  it('should clear productToDelete on cancel', () => {
    component['productToDelete'].set(mockProducts[0]);
    component['onDeleteCancel']();
    expect(component['productToDelete']()).toBeNull();
  });

  it('should navigate to product/new on add', () => {
    const router = TestBed.inject(Router);
    const spy = vi.spyOn(router, 'navigate');
    component['onAdd']();
    expect(spy).toHaveBeenCalledWith(['/product/new']);
  });

  it('should navigate to product edit on edit', () => {
    const router = TestBed.inject(Router);
    const spy = vi.spyOn(router, 'navigate');
    component['onEdit'](mockProducts[0]);
    expect(spy).toHaveBeenCalledWith(['/product', 'trj-crd', 'edit']);
  });

  it('should set productToDelete on delete request', () => {
    component['onDeleteRequest'](mockProducts[0]);
    expect(component['productToDelete']()).toEqual(mockProducts[0]);
  });
});
