import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Component } from '@angular/core';
import { FinancialProduct } from '../../../core/models/financial-product.model';
import { TableComponent } from './table.component';

describe('TableComponent', () => {
  let component: TableComponent;
  let fixture: ComponentFixture<TableComponent>;

  const mockColumns = [
    { key: 'logo', label: 'Logo', type: 'image' as const },
    { key: 'name', label: 'Nombre', type: 'text' as const },
    { key: 'description', label: 'Descripción', type: 'text' as const },
    { key: 'date_release', label: 'Fecha Liberación', type: 'date' as const },
    { key: 'date_revision', label: 'Fecha Revisión', type: 'date' as const },
  ];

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

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TableComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TableComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('columns', mockColumns);
    fixture.componentRef.setInput('data', mockProducts);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render rows for each product', () => {
    const rows = fixture.nativeElement.querySelectorAll('.table__row');
    expect(rows.length).toBe(2);
  });

  it('should display product name in each row', () => {
    const cells = fixture.nativeElement.querySelectorAll('.table__td');
    const cellTexts = Array.from(cells).map((cell) => (cell as HTMLElement).textContent?.trim());
    expect(cellTexts.some((t) => t?.includes('Tarjeta de Crédito'))).toBe(true);
    expect(cellTexts.some((t) => t?.includes('Tarjeta de Débito'))).toBe(true);
  });

  it('should display product logo as image', () => {
    const logos = fixture.nativeElement.querySelectorAll('.table__img');
    expect(logos.length).toBe(2);
    expect((logos[0] as HTMLImageElement).src).toContain('example.com/logo.png');
  });

  it('should not render context menu when no actionsTemplate', () => {
    const menus = fixture.nativeElement.querySelectorAll('app-context-menu');
    expect(menus.length).toBe(0);
  });
});
