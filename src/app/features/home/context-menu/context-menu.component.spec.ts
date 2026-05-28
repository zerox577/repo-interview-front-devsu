import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ContextMenuComponent } from './context-menu.component';
import { FinancialProduct } from '../../../core/models/financial-product.model';

describe('ContextMenuComponent', () => {
  let component: ContextMenuComponent;
  let fixture: ComponentFixture<ContextMenuComponent>;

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
      imports: [ContextMenuComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ContextMenuComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('product', mockProduct);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render trigger button', () => {
    const trigger = fixture.nativeElement.querySelector('.context-menu__trigger');
    expect(trigger).toBeTruthy();
  });

  it('should toggle dropdown on trigger click', () => {
    const trigger = fixture.nativeElement.querySelector('.context-menu__trigger');
    trigger.click();
    fixture.detectChanges();

    const dropdown = fixture.nativeElement.querySelector('.context-menu__dropdown');
    expect(dropdown).toBeTruthy();

    trigger.click();
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.context-menu__dropdown')).toBeFalsy();
  });

  it('should emit edit event', () => {
    const spy = vi.fn();
    component.edit.subscribe(spy);

    component['onEdit']();
    expect(spy).toHaveBeenCalledWith(mockProduct);
  });

  it('should emit delete event', () => {
    const spy = vi.fn();
    component.delete.subscribe(spy);

    component['onDelete']();
    expect(spy).toHaveBeenCalledWith(mockProduct);
  });

  it('should close dropdown on document click', () => {
    component['open'].set(true);
    document.body.click();
    expect(component['open']()).toBe(false);
  });
});
