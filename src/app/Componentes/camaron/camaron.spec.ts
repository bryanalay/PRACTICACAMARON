import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Camaron } from './camaron';

describe('Camaron', () => {
  let component: Camaron;
  let fixture: ComponentFixture<Camaron>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Camaron]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Camaron);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
