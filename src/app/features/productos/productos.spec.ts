import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { StoreService } from '../../core/servicios/store-service';
import { ProductosComponent } from './productos';

describe('ProductosComponent', () => {
  let component: ProductosComponent;
  let fixture: ComponentFixture<ProductosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductosComponent],
      providers: [
        provideRouter([]),
        {
          provide: StoreService,
          useValue: {
            getProductos: () => of([{
              id: 1,
              category_id: 1,
              name: 'Monitor 4K',
              description: null,
              price: 250,
              stock: 4,
              image_path: null,
              active: true
            }]),
            getCategorias: () => of([])
          }
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ProductosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('matches a name case-insensitively while ignoring spaces', () => {
    component.busqueda = 'm o n i t o r';
    expect(component.filtrados).toHaveLength(1);
    expect(component.filtrados[0].name).toBe('Monitor 4K');
  });

  it('shows an empty state when the search has no matches', () => {
    component.busqueda = 'inexistente';
    fixture.detectChanges();
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('No se encontraron productos.');
  });
});
