import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CarSystem } from './car-system';

describe('CarSystem', () => {
  let component: CarSystem;
  let fixture: ComponentFixture<CarSystem>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CarSystem]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CarSystem);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
