import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Categoria } from '../../core/servicios/store-service';
import { ModalComponent } from './modal';

describe('ModalComponent', () => {
  let component: ModalComponent;
  let fixture: ComponentFixture<ModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ModalComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ModalComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('rejects missing categories and non-integer or negative stock', () => {
    component.form.setValue({
      nombre: 'Producto',
      categoriaId: 0,
      precio: 2,
      stock: 1.5,
      descripcion: ''
    });

    expect(component.form.invalid).toBe(true);
    expect(component.form.controls.categoriaId.invalid).toBe(true);
    expect(component.form.controls.stock.hasError('integer')).toBe(true);
    expect(component.form.controls.stock.hasError('min')).toBe(false);

    component.form.controls.stock.setValue(-1);
    expect(component.form.controls.stock.hasError('min')).toBe(true);

    component.form.controls.precio.setValue(-1);
    expect(component.form.controls.precio.hasError('min')).toBe(true);

    component.form.controls.nombre.setValue('   ');
    expect(component.form.controls.nombre.hasError('required')).toBe(true);
  });

  it('emits a valid product locally without requiring an image', () => {
    const categoria: Categoria = { id: 2, name: 'Audio', active: true };
    component.categorias = [categoria];
    component.form.setValue({
      nombre: '  Audífonos  ',
      categoriaId: 2,
      precio: 0,
      stock: 0,
      descripcion: 'Demo'
    });

    let productoEmitido: unknown;
    component.guardar.subscribe((producto) => (productoEmitido = producto));
    component.guardarProducto();

    expect(productoEmitido).toMatchObject({
      name: 'Audífonos',
      category_id: 2,
      price: 0,
      stock: 0,
      image_path: null
    });
  });
});
