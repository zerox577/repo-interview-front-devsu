import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Component } from '@angular/core';
import { TooltipDirective } from './tooltip.directive';

@Component({
  standalone: true,
  template: '<span appTooltip="Test tooltip">Hover me</span>',
  imports: [TooltipDirective],
})
class TestHostComponent {}

describe('TooltipDirective', () => {
  let fixture: ComponentFixture<TestHostComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestHostComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TestHostComponent);
    fixture.detectChanges();
  });

  it('should create tooltip element on mouseenter', () => {
    const span = fixture.nativeElement.querySelector('span');
    span.dispatchEvent(new MouseEvent('mouseenter'));
    fixture.detectChanges();

    const tooltip = document.body.querySelector('.app-tooltip');
    expect(tooltip).toBeTruthy();
    expect(tooltip?.textContent).toBe('Test tooltip');

    // Cleanup
    if (tooltip) tooltip.remove();
  });

  it('should remove tooltip element on mouseleave', () => {
    const span = fixture.nativeElement.querySelector('span');
    span.dispatchEvent(new MouseEvent('mouseenter'));
    fixture.detectChanges();

    const tooltipBefore = document.body.querySelector('.app-tooltip');
    expect(tooltipBefore).toBeTruthy();

    span.dispatchEvent(new MouseEvent('mouseleave'));
    fixture.detectChanges();

    const tooltipAfter = document.body.querySelector('.app-tooltip');
    expect(tooltipAfter).toBeFalsy();

    // Cleanup
    if (tooltipBefore) tooltipBefore.remove();
  });
});
