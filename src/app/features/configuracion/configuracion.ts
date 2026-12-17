import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { forkJoin } from 'rxjs';
import { Categoria, Producto, StoreService } from '../../core/servicios/store-service';
import { EstadoComponent } from '../../shared/estado/estado';
import { IconoComponent } from '../../shared/icono/icono';

@Component({
  selector: 'app-configuracion',
  standalone: true,
  imports: [FormsModule, EstadoComponent, IconoComponent],
  templateUrl: './configuracion.html',
  styleUrl: './configuracion.css'
})
export class ConfiguracionComponent implements OnInit {
  private store = inject(StoreService);
  private cdr = inject(ChangeDetectorRef);

  categorias: Categoria[] = [];
  productos: Producto[] = [];
  filtroEstado: 'Todos' | 'Activos' | 'Inactivos' = 'Todos';
  cargando = true;
  readonly filtros = ['Todos', 'Activos', 'Inactivos'] as const;
  error = '';

  ngOnInit() {
    this.cargar();
  }

  cargar() {
    this.cargando = true;
    this.error = '';
    forkJoin({
      categorias: this.store.getCategorias(),
      productos: this.store.getProductos()
    }).subscribe({
      next: ({ categorias, productos }) => {
        this.categorias = categorias;
        this.productos = productos;
        this.cargando = false;
        this.cdr.markForCheck();
      },
      error: () => {
        this.error = 'No se pudieron cargar las categorías.';
        this.cargando = false;
        this.cdr.markForCheck();
      }
    });
  }

  get filtradas() {
    if (this.filtroEstado === 'Activos') return this.categorias.filter((c) => c.active);
    if (this.filtroEstado === 'Inactivos') return this.categorias.filter((c) => !c.active);
    return this.categorias;
  }

  contarProductos(cat: Categoria): number {
    return this.productos.filter((producto) => producto.category_id === cat.id).length;
  }

  cambiarEstado(cat: Categoria) {
    // Cambio de estado local acorde al flujo de la pantalla
    cat.active = !cat.active;
  }
}