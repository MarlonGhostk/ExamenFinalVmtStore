import { ChangeDetectorRef, Component, EventEmitter, Input, OnChanges, Output, inject } from '@angular/core';
import { FormBuilder, FormControl, ReactiveFormsModule, ValidatorFn, Validators } from '@angular/forms';
import { Categoria, Producto } from '../../core/servicios/store-service';
import { IconoComponent } from '../icono/icono';

const integerValidator: ValidatorFn = (control) =>
  Number.isInteger(Number(control.value)) ? null : { integer: true };
const nonBlankValidator: ValidatorFn = (control) =>
  typeof control.value === 'string' && control.value.trim().length > 0
    ? null
    : { required: true };

@Component({
  selector: 'app-modal',
  standalone: true,
  imports: [ReactiveFormsModule, IconoComponent],
  templateUrl: './modal.html',
  styleUrl: './modal.css'
})
export class ModalComponent implements OnChanges {
  private formBuilder = inject(FormBuilder);

  @Input() abierto = false;
  @Input() categorias: Categoria[] = [];
  @Output() guardar = new EventEmitter<Producto>();
  @Output() cerrar = new EventEmitter<void>();

  private cdr = inject(ChangeDetectorRef);

  estado = new FormControl(true, { nonNullable: true });
  imagen: string | null = null;
  errorImagen = '';
  intentoGuardado = false;
  form = this.formBuilder.nonNullable.group({
    nombre: ['', nonBlankValidator],
    categoriaId: [0, [Validators.required, Validators.min(1)]],
    precio: this.formBuilder.control<number | null>(null, [Validators.required, Validators.min(0)]),
    stock: this.formBuilder.control<number | null>(null, [Validators.required, Validators.min(0), integerValidator]),
    descripcion: ['']
  });

  ngOnChanges() {
    if (!this.form.controls.categoriaId.value && this.categorias.length) {
      this.form.controls.categoriaId.setValue(this.categorias[0].id);
    }
  }

  invalido(campo: 'nombre' | 'categoriaId' | 'precio' | 'stock' | 'descripcion') {
    const control = this.form.controls[campo];
    return control.invalid && (this.intentoGuardado || control.touched);
  }

  guardarProducto() {
    this.intentoGuardado = true;
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const valores = this.form.getRawValue();

    this.guardar.emit({
      id: Date.now(),
      name: valores.nombre.trim(),
      category_id: valores.categoriaId,
      price: valores.precio!,
      stock: valores.stock!,
      description: valores.descripcion.trim(),
      image_path: this.imagen,
      active: this.estado.value,
      exam_categories: this.categorias.find((categoria) => categoria.id === valores.categoriaId) ?? null
    });

    this.limpiar();
  }

  cancelar() {
    this.limpiar();
    this.cerrar.emit();
  }

  seleccionar(evento: Event) {
    const input = evento.target as HTMLInputElement;
    this.leerImagen(input.files?.[0]);
    input.value = '';
  }

  soltar(evento: DragEvent) {
    evento.preventDefault();
    this.leerImagen(evento.dataTransfer?.files[0]);
  }

  private leerImagen(archivo?: File) {
    if (!archivo) return;
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(archivo.type) || archivo.size > 5 * 1024 * 1024) {
      this.errorImagen = 'Usa una imagen JPEG, PNG o WebP de máximo 5 MB.';
      return;
    }
    const lector = new FileReader();
    lector.onload = () => {
      this.imagen = lector.result as string;
      this.errorImagen = '';
      this.cdr.markForCheck();
    };
    lector.readAsDataURL(archivo);
  }

  private limpiar() {
    this.estado.reset();
    this.imagen = null;
    this.errorImagen = '';
    this.intentoGuardado = false;
    this.form.reset({
      nombre: '',
      categoriaId: this.categorias[0]?.id ?? 0,
      precio: null,
      stock: null,
      descripcion: ''
    });
  }
}