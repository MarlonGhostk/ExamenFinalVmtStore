import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { Producto, StoreService } from '../../core/servicios/store-service';
import { obtenerImagenProducto } from '../../core/servicios/store-service';
import { EstadoComponent } from '../../shared/estado/estado';
import { IconoComponent } from '../../shared/icono/icono';
import { codigoProducto } from '../../core/servicios/store-service';

@Component({
  selector: 'app-detalle',
  standalone: true,
  imports: [RouterLink, CurrencyPipe, EstadoComponent, IconoComponent],
  templateUrl: './detalle.html',
  styleUrl: './detalle.css'
})
export class DetalleComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private store = inject(StoreService);
  private cdr = inject(ChangeDetectorRef);

  producto: Producto | null = null;
  imagenConError = false;
  cargando = true;
  error = '';

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) {
      this.error = 'No se encontró el identificador del producto.';
      this.cargando = false;
      return;
    }

    this.store.getProductoPorId(id).subscribe({
      next: (res) => {
        this.producto = res[0] ?? null;
        this.cargando = false;
        this.cdr.markForCheck();
      },
      error: () => {
        this.error = 'No se pudo cargar el producto.';
        this.cargando = false;
        this.cdr.markForCheck();
      }
    });
  }

  get categoria(): string {
    return this.producto?.exam_categories?.name || 'Sin categoría';
  }

  get codigo(): string {
    return this.producto ? codigoProducto(this.producto, this.categoria) : '';
  }

  get imagenSrc(): string | null {
    return obtenerImagenProducto(this.producto);
  }
}