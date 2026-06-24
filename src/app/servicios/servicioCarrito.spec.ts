import { TestBed } from '@angular/core/testing';

import { servicioCarrito } from './servicioCarrito';

describe('Carrito', () => {
  let service: servicioCarrito;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(servicioCarrito);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
