import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ProductFormComponent } from './product-form.component';
import { FinancialProduct } from '../../core/models/financial-product.model';

describe('ProductFormComponent', () => {
  let component: ProductFormComponent;
  let fixture: ComponentFixture<ProductFormComponent>;
  let httpMock: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductFormComponent],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ProductFormComponent);
    component = fixture.componentInstance;
    httpMock = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have form title Registrar', () => {
    const title = fixture.nativeElement.querySelector('.product-form__title');
    expect(title.textContent).toContain('Registrar');
  });

  it('should have back, reset and submit buttons', () => {
    const buttons = fixture.nativeElement.querySelectorAll('.product-form__btn');
    expect(buttons.length).toBe(2);

    const backBtn = fixture.nativeElement.querySelector('.product-form__back');
    const resetBtn = fixture.nativeElement.querySelector('.product-form__btn--reset');
    const submitBtn = fixture.nativeElement.querySelector('.product-form__btn--submit');
    expect(backBtn).toBeTruthy();
    expect(resetBtn).toBeTruthy();
    expect(submitBtn).toBeTruthy();
  });

  it('should show Volver on back button and navigate home', () => {
    const backBtn: HTMLButtonElement = fixture.nativeElement.querySelector('.product-form__back');
    expect(backBtn.textContent?.trim()).toBe('Volver');

    const goBackSpy = vi.spyOn(component as any, 'goBack');
    backBtn.click();
    expect(goBackSpy).toHaveBeenCalled();
  });

  it('should show Reiniciar text on reset button when creating', () => {
    const resetBtn: HTMLButtonElement = fixture.nativeElement.querySelector('.product-form__btn--reset');
    expect(resetBtn.textContent?.trim()).toBe('Reiniciar');
  });

  it('should call onReset on reset button when creating', () => {
    const spy = vi.spyOn(component as any, 'onReset');
    const resetBtn: HTMLButtonElement = fixture.nativeElement.querySelector('.product-form__btn--reset');
    resetBtn.click();
    expect(spy).toHaveBeenCalled();
  });

  it('should show Volver text and call goBack on reset button when editing', () => {
    (component as any).isEdit.set(true);
    fixture.detectChanges();

    const resetBtn: HTMLButtonElement = fixture.nativeElement.querySelector('.product-form__btn--reset');
    expect(resetBtn.textContent?.trim()).toBe('Volver');

    const goBackSpy = vi.spyOn(component as any, 'goBack');
    resetBtn.click();
    expect(goBackSpy).toHaveBeenCalled();
  });

  it('should disable submit when form is invalid', () => {
    const submitBtn: HTMLButtonElement = fixture.nativeElement.querySelector('.product-form__btn--submit');
    expect(submitBtn.disabled).toBe(true);
  });

  it('should have 5 form fields when creating', () => {
    const inputs = fixture.nativeElement.querySelectorAll('.product-form__input');
    expect(inputs.length).toBe(5);
  });

  it('should have 6 form fields when editing', () => {
    (component as any).isEdit.set(true);
    fixture.detectChanges();
    const inputs = fixture.nativeElement.querySelectorAll('.product-form__input');
    expect(inputs.length).toBe(6);
  });

  it('should update revision date when release date changes', () => {
    component['dateRelease'].set(new Date('2025-06-01T00:00:00.000Z'));
    component['onDateReleaseChange']();
    expect(component['dateRevisionStr']).toBe('2026-06-01');
  });

  it('should validate id error for short values', () => {
    component['id'].set('ab');
    component['idTouched'].set(true);
    expect(component['idError']).toBe('ID no válido!');
  });

  it('should validate id error for long values', () => {
    component['id'].set('abcdefghijklmn');
    component['idTouched'].set(true);
    expect(component['idError']).toBe('ID no válido!');
  });

  it('should return null id error for empty value', () => {
    component['id'].set('');
    expect(component['idError']).toBeNull();
  });

  it('should validate name error for empty', () => {
    component['name'].set('');
    expect(component['nameError']).toBe('Este campo es requerido!');
  });

  it('should validate name error for short value', () => {
    component['name'].set('abc');
    expect(component['nameError']).toBe('Nombre no válido!');
  });

  it('should validate description error for empty', () => {
    component['description'].set('');
    expect(component['descriptionError']).toBe('Este campo es requerido!');
  });

  it('should validate description error for short value', () => {
    component['description'].set('short');
    expect(component['descriptionError']).toBe('Descripción no válida!');
  });

  it('should validate logo error for empty', () => {
    component['logo'].set('');
    expect(component['logoError']).toBe('Este campo es requerido!');
  });

  it('should validate date release error for empty', () => {
    component['dateRelease'].set(null);
    expect(component['dateReleaseError']).toBe('Este campo es requerido!');
  });

  it('should validate date release error for past date', () => {
    component['dateRelease'].set(new Date('2020-01-01T00:00:00.000Z'));
    expect(component['dateReleaseError']).toBe('Fecha debe ser igual o mayor a hoy!');
  });

  it('should return null dateReleaseError for future date', () => {
    component['dateRelease'].set(new Date('2099-06-01T00:00:00.000Z'));
    expect(component['dateReleaseError']).toBeNull();
  });

  it('should return null dateReleaseError when editing with past date', () => {
    (component as any).isEdit.set(true);
    component['dateRelease'].set(new Date('2020-01-01T00:00:00.000Z'));
    expect(component['dateReleaseError']).toBeNull();
  });

  it('should validate date revision error for empty', () => {
    component['dateRevision'].set(null);
    expect(component['dateRevisionError']).toBe('Este campo es requerido!');
  });

  it('should return isValid false when fields are empty', () => {
    expect(component['isValid']).toBe(false);
  });

  it('should return isValid true when all fields are valid', () => {
    component['id'].set('val-01');
    component['name'].set('Producto Válido');
    component['description'].set('Descripción válida del producto');
    component['logo'].set('https://example.com/logo.png');
    component['dateRelease'].set(new Date('2099-06-01T00:00:00.000Z'));
    component['dateRevision'].set(new Date('2027-06-01T00:00:00.000Z'));

    expect(component['idError']).toBeNull();
    expect(component['nameError']).toBeNull();
    expect(component['descriptionError']).toBeNull();
    expect(component['logoError']).toBeNull();
    expect(component['dateReleaseError']).toBeNull();
    expect(component['dateRevisionError']).toBeNull();
    expect(component['isValid']).toBe(true);
  });

  it('should reset form on reset', () => {
    component['id'].set('test-01');
    component['name'].set('Test');
    component['logo'].set('https://example.com/logo.png');
    component['dateRelease'].set(new Date('2099-06-01T00:00:00.000Z'));
    component['onReset']();

    expect(component['id']()).toBe('');
    expect(component['name']()).toBe('');
    expect(component['logo']()).toBe('');
    expect(component['dateRelease']()).toBeNull();
    expect(component['error']()).toBeNull();
  });

  it('should call create on submit when not editing', () => {
    component['id'].set('new-01');
    component['name'].set('Nuevo Producto');
    component['description'].set('Descripción del nuevo producto');
    component['logo'].set('https://example.com/logo.png');
    component['dateRelease'].set(new Date('2099-06-01T00:00:00.000Z'));
    component['dateRevision'].set(new Date('2027-06-01T00:00:00.000Z'));

    component['onSubmit']();

    const req = httpMock.expectOne('http://localhost:3002/bp/products');
    expect(req.request.method).toBe('POST');
    req.flush({} as FinancialProduct);
  });

  it('should handle submit error', () => {
    component['id'].set('new-01');
    component['name'].set('Nuevo Producto');
    component['description'].set('Descripción del nuevo producto');
    component['logo'].set('https://example.com/logo.png');
    component['dateRelease'].set(new Date('2099-06-01T00:00:00.000Z'));
    component['dateRevision'].set(new Date('2027-06-01T00:00:00.000Z'));

    component['onSubmit']();

    const req = httpMock.expectOne('http://localhost:3002/bp/products');
    req.flush('Error', { status: 500, statusText: 'Server Error' });

    expect(component['error']()).toBeTruthy();
    expect(component['submitting']()).toBe(false);
  });

  it('should not submit when invalid', () => {
    component['onSubmit']();
    expect(component['submitting']()).toBe(false);
  });

  it('should verify id existence when id changes', () => {
    component['id'].set('abc');
    component['idTouched'].set(true);
    component['onIdChange']();

    const req = httpMock.expectOne('http://localhost:3002/bp/products/verification/abc');
    expect(req.request.method).toBe('GET');
    req.flush(true);

    expect(component['idExists']()).toBe(true);
  });

  it('should load product by id', () => {
    const product: FinancialProduct = {
      id: 'test-01',
      name: 'Test Product',
      description: 'Test description for product',
      logo: 'https://example.com/logo.png',
      date_release: '2025-01-01',
      date_revision: '2026-01-01',
    };

    component['loadProduct']('test-01');

    const req = httpMock.expectOne('http://localhost:3002/bp/products/test-01');
    expect(req.request.method).toBe('GET');
    req.flush(product);

    expect(component['id']()).toBe('test-01');
    expect(component['name']()).toBe('Test Product');
    expect(component['loading']()).toBe(false);
  });

  it('should set error on load product failure', () => {
    component['loadProduct']('test-01');

    const req = httpMock.expectOne('http://localhost:3002/bp/products/test-01');
    req.flush('Error', { status: 500, statusText: 'Server Error' });

    expect(component['error']()).toBeTruthy();
    expect(component['loading']()).toBe(false);
  });

  it('should parse date on date release input', () => {
    component['onDateReleaseInput']('2099-06-01');
    expect(component['dateRelease']()).toEqual(new Date(Date.UTC(2099, 5, 1)));
    expect(component['dateReleaseTouched']()).toBe(true);
    expect(component['dateRevision']()).toBeTruthy();
  });

  it('should parse date on date revision input', () => {
    component['onDateRevisionInput']('2100-06-01');
    expect(component['dateRevision']()).toEqual(new Date(Date.UTC(2100, 5, 1)));
  });

  it('should clear date on empty date release input', () => {
    component['dateRelease'].set(new Date('2099-06-01T00:00:00.000Z'));
    component['onDateReleaseInput']('');
    expect(component['dateRelease']()).toBeNull();
  });

  it('should call update on submit when editing', () => {
    (component as any).isEdit.set(true);
    component['id'].set('test-01');
    component['name'].set('Producto Editado');
    component['description'].set('Descripción editada del producto');
    component['logo'].set('https://example.com/logo.png');
    component['dateRelease'].set(new Date('2099-06-01T00:00:00.000Z'));
    component['dateRevision'].set(new Date('2100-06-01T00:00:00.000Z'));

    component['onSubmit']();

    const req = httpMock.expectOne('http://localhost:3002/bp/products/test-01');
    expect(req.request.method).toBe('PUT');
    req.flush({} as FinancialProduct);
  });
});
