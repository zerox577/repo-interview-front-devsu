import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProductDeleteComponent } from './product-delete.component';
import { FinancialProduct } from '../../core/models/financial-product.model';

describe('ProductDeleteComponent', () => {
  let component: ProductDeleteComponent;
  let fixture: ComponentFixture<ProductDeleteComponent>;

  const mockProduct: FinancialProduct = {
    id: 'trj-crd',
    name: 'Tarjeta de Crédito',
    description: 'Descripción',
    logo: 'https://example.com/logo.png',
    date_release: '2023-01-01',
    date_revision: '2024-01-01',
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductDeleteComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ProductDeleteComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('product', mockProduct);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display product name in message', () => {
    const title = fixture.nativeElement.querySelector('.modal__title');
    expect(title.textContent).toContain('Tarjeta de Crédito');
  });

  it('should emit confirm on confirm click', () => {
    const spy = vi.fn();
    component.confirm.subscribe(spy);

    const btn = fixture.nativeElement.querySelector('.modal__btn--confirm');
    btn.click();

    expect(spy).toHaveBeenCalled();
  });

  it('should emit cancel on cancel click', () => {
    const spy = vi.fn();
    component.cancel.subscribe(spy);

    const btn = fixture.nativeElement.querySelector('.modal__btn--cancel');
    btn.click();

    expect(spy).toHaveBeenCalled();
  });

  it('should emit cancel on overlay click', () => {
    const spy = vi.fn();
    component.cancel.subscribe(spy);

    const overlay = fixture.nativeElement.querySelector('.overlay');
    overlay.click();

    expect(spy).toHaveBeenCalled();
  });
});
