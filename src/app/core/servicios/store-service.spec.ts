import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { obtenerImagenProducto, StoreService } from './store-service';

describe('StoreService', () => {
  let service: StoreService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()]
    });
    service = TestBed.inject(StoreService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('builds the public Storage URL from an image path and handles null paths', () => {
    expect(
      obtenerImagenProducto({
        id: 1,
        category_id: 1,
        name: 'Producto',
        description: null,
        price: 1,
        stock: 1,
        image_path: 'catalogo/imagen uno.png',
        active: true
      })
    ).toContain('/storage/v1/object/public/exam-products/catalogo/imagen%20uno.png');

    expect(
      obtenerImagenProducto({
        id: 1,
        category_id: 1,
        name: 'Producto',
        description: null,
        price: 1,
        stock: 1,
        image_path: null,
        active: true
      })
    ).toBeNull();
  });
});
