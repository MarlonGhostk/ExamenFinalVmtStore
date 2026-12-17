import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TarjetaComponent as Tarjeta } from './tarjeta';

describe('Tarjeta', () => {
  let component: Tarjeta;
  let fixture: ComponentFixture<Tarjeta>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Tarjeta],
    }).compileComponents();

    fixture = TestBed.createComponent(Tarjeta);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('producto', {
      id: 1, category_id: 1, name: 'Demo', description: null,
      price: 1, stock: 1, image_path: null, active: true,
    });
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
