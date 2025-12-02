import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TermousoComponent } from './termouso.component';

describe('TermousoComponent', () => {
  let component: TermousoComponent;
  let fixture: ComponentFixture<TermousoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TermousoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TermousoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
