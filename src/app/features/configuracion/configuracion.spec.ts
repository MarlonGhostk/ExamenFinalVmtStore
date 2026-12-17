import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { StoreService } from '../../core/servicios/store-service';
import { ConfiguracionComponent } from './configuracion';

describe('ConfiguracionComponent', () => {
  let component: ConfiguracionComponent;
  let fixture: ComponentFixture<ConfiguracionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConfiguracionComponent],
      providers: [
        {
          provide: StoreService,
          useValue: {
            getCategorias: () => of([]),
            getProductos: () => of([])
          }
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ConfiguracionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('shows an empty state when categories do not match the filter', () => {
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('No hay categorías para este filtro.');
  });
});
