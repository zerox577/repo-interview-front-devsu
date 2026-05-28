import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SearchBoxComponent } from './search-box.component';

describe('SearchBoxComponent', () => {
  let component: SearchBoxComponent;
  let fixture: ComponentFixture<SearchBoxComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SearchBoxComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(SearchBoxComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should emit search query on input', () => {
    const spy = vi.fn();
    component.search.subscribe(spy);

    const input: HTMLInputElement = fixture.nativeElement.querySelector('input');
    input.value = 'Tarjeta';
    input.dispatchEvent(new Event('input'));

    expect(spy).toHaveBeenCalledWith('Tarjeta');
  });

  it('should render input with placeholder', () => {
    const input: HTMLInputElement = fixture.nativeElement.querySelector('input');
    expect(input).toBeTruthy();
    expect(input.placeholder).toBe('Search...');
  });
});
