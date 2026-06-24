import { TestBed } from '@angular/core/testing';

import { ServicioFavoritos } from './servicio-favoritos';

describe('ServicioFavoritos', () => {
  let service: ServicioFavoritos;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ServicioFavoritos);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
