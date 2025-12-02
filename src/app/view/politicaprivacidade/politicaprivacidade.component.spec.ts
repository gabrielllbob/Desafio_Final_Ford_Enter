import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PoliticaprivacidadeComponent } from './politicaprivacidade.component';

describe('PoliticaprivacidadeComponent', () => {
  let component: PoliticaprivacidadeComponent;
  let fixture: ComponentFixture<PoliticaprivacidadeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PoliticaprivacidadeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PoliticaprivacidadeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
