import { Component, input, model } from '@angular/core';
import { IconoComponent } from '../icono/icono';

@Component({
  selector: 'app-buscador',
  imports: [IconoComponent],
  templateUrl: './buscador.html',
  styleUrl: './buscador.css',
})
export class BuscadorComponent {
  valor = model('');
  placeholder = input('Buscar...');
  etiqueta = input('Buscar');

  actualizar(evento: Event) {
    this.valor.set((evento.target as HTMLInputElement).value);
  }
}