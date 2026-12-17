import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { StoreService } from '../../core/servicios/store-service';
import { VendedoresComponent } from './vendedores';

describe('VendedoresComponent', () => {
  let component: VendedoresComponent;
  let fixture: ComponentFixture<VendedoresComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VendedoresComponent],
      providers: [
        { provide: StoreService, useValue: { getVendedores: () => of([]) } }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(VendedoresComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('shows an empty state when no sellers are returned', () => {
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('No hay vendedores disponibles.');
  });
});
