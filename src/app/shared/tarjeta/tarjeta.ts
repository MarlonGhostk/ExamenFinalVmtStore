import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { codigoProducto, obtenerImagenProducto, Producto } from '../../core/servicios/store-service';

@Component({
  selector: 'app-tarjeta',
  standalone: true,
  imports: [CurrencyPipe],
  templateUrl: './tarjeta.html',
  styleUrl: './tarjeta.css'
})
export class TarjetaComponent {
  @Input({ required: true }) producto!: Producto;
  @Input() categoriaNombre = 'Sin categoría';
  @Output() verDetalle = new EventEmitter<string | number>();

  imagenConError = false;

  get codigo() {
    return codigoProducto(this.producto, this.producto.exam_categories?.name || this.categoriaNombre);
  }

  get imagenSrc(): string | null {
    return obtenerImagenProducto(this.producto);
  }
}