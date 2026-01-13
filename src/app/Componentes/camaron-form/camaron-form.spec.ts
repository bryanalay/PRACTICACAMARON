import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CamaronForm } from './camaron-form';

describe('CamaronForm', () => {
  let component: CamaronForm;
  let fixture: ComponentFixture<CamaronForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CamaronForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CamaronForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
