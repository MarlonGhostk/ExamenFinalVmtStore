import { Component, EventEmitter, Input, Output } from '@angular/core';
import { IconoComponent } from '../icono/icono';

@Component({
  selector: 'app-estado',
  imports: [IconoComponent],
  templateUrl: './estado.html',
  styleUrl: './estado.css',
})
export class EstadoComponent {
  @Input() tipo: 'cargando' | 'error' | 'vacio' = 'vacio';
  @Input({ required: true }) mensaje = '';
  @Output() reintentar = new EventEmitter<void>();
}
