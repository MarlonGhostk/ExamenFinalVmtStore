import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { StoreService } from '../../core/servicios/store-service';
import { ClientesComponent } from './clientes';

describe('ClientesComponent', () => {
  let component: ClientesComponent;
  let fixture: ComponentFixture<ClientesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClientesComponent],
      providers: [
        { provide: StoreService, useValue: { getClientes: () => of([]) } }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ClientesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('shows an empty state when no customers are returned', () => {
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('No hay clientes disponibles.');
  });
});
