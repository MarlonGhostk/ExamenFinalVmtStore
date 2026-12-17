import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { forkJoin } from 'rxjs';
import { Categoria, Producto, StoreService, codigoProducto } from '../../core/servicios/store-service';
import { TarjetaComponent } from '../../shared/tarjeta/tarjeta';
import { ModalComponent } from '../../shared/modal/modal';
import { EstadoComponent } from '../../shared/estado/estado';
import { IconoComponent } from '../../shared/icono/icono';
import { BuscadorComponent } from '../../shared/buscador/buscador';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [FormsModule, TarjetaComponent, ModalComponent, EstadoComponent, IconoComponent, BuscadorComponent],
  templateUrl: './productos.html',
  styleUrl: './productos.css'
})
export class ProductosComponent implements OnInit {
  private store = inject(StoreService);
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef);

  productos: Producto[] = [];
  categorias: Categoria[] = [];
  busqueda = '';
  categoriaFiltro = 0;
  aviso = '';
  modalAbierto = false;
  cargando = true;
  error = '';

  ngOnInit() {
    this.cargar();
  }

  cargar() {
    this.cargando = true;
    this.error = '';
    forkJoin({
      productos: this.store.getProductos(),
      categorias: this.store.getCategorias()
    }).subscribe({
      next: ({ productos, categorias }) => {
        this.productos = productos;
        this.categorias = categorias;
        this.cargando = false;
        this.cdr.markForCheck();
      },
      error: () => {
        this.error = 'No se pudieron cargar los productos o las categorías.';
        this.cargando = false;
        this.cdr.markForCheck();
      }
    });
  }

  get filtrados() {
    const q = this.normalizar(this.busqueda);
    return this.productos.filter((p) => {
      const categoria = this.nombreCategoria(p);
      const texto = this.normalizar(`${p.name} ${categoria} ${codigoProducto(p, categoria)}`);
      return (!this.categoriaFiltro || p.category_id === this.categoriaFiltro) && texto.includes(q);
    });
  }

  private normalizar(valor: string): string {
    return valor.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase().replace(/\s+/g, '');
  }

  nombreCategoria(producto: Producto): string {
    if (producto.exam_categories?.name) {
      return producto.exam_categories.name;
    }
    const encontrada = this.categorias.find(
      (c) => c.id === producto.category_id
    );
    return encontrada?.name || 'Sin categoría';
  }

  agregarProducto(nuevo: Producto) {
    // Actualiza el listado local como indica la arquitectura de demostración
    this.productos = [nuevo, ...this.productos];
    this.modalAbierto = false;
    this.aviso = `Producto "${nuevo.name}" agregado al listado local.`;
  }

  irADetalle(id: string | number) {
    this.router.navigate(['/productos', id]);
  }
}