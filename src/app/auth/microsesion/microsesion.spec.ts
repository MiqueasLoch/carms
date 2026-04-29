import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Microsesion } from './microsesion';

describe('Microsesion', () => {
  let component: Microsesion;
  let fixture: ComponentFixture<Microsesion>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Microsesion],
    }).compileComponents();

    fixture = TestBed.createComponent(Microsesion);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
