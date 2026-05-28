import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PaginatorComponent } from './paginator.component';

describe('PaginatorComponent', () => {
  let component: PaginatorComponent;
  let fixture: ComponentFixture<PaginatorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PaginatorComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(PaginatorComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('total', 10);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display total count', () => {
    const totalEl = fixture.nativeElement.querySelector('.paginator__total');
    expect(totalEl.textContent).toContain('10 Resultados');
  });

  it('should emit pageSizeChange on select change', () => {
    const spy = vi.fn();
    component.pageSizeChange.subscribe(spy);

    const select: HTMLSelectElement = fixture.nativeElement.querySelector('.paginator__select');
    select.value = '10';
    select.dispatchEvent(new Event('change'));

    expect(spy).toHaveBeenCalledWith('10');
  });

  it('should go to previous page', () => {
    fixture.componentRef.setInput('pageIndex', 1);
    fixture.detectChanges();

    const spy = vi.fn();
    component.pageIndexChange.subscribe(spy);

    const buttons = fixture.nativeElement.querySelectorAll('.paginator__btn');
    buttons[0].click();

    expect(spy).toHaveBeenCalledWith(0);
  });

  it('should go to next page', () => {
    const spy = vi.fn();
    component.pageIndexChange.subscribe(spy);

    fixture.componentRef.setInput('total', 20);
    fixture.componentRef.setInput('pageSize', 5);
    fixture.detectChanges();

    const buttons = fixture.nativeElement.querySelectorAll('.paginator__btn');
    buttons[1].click();

    expect(spy).toHaveBeenCalledWith(1);
  });

  it('should disable previous on first page', () => {
    fixture.componentRef.setInput('pageIndex', 0);
    fixture.detectChanges();

    const buttons: HTMLButtonElement[] = fixture.nativeElement.querySelectorAll('.paginator__btn');
    expect(buttons[0].disabled).toBe(true);
  });

  it('should disable next on last page', () => {
    fixture.componentRef.setInput('total', 5);
    fixture.componentRef.setInput('pageSize', 5);
    fixture.componentRef.setInput('pageIndex', 0);
    fixture.detectChanges();

    const buttons: HTMLButtonElement[] = fixture.nativeElement.querySelectorAll('.paginator__btn');
    expect(buttons[1].disabled).toBe(true);
  });
});
