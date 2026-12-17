import { Component, Input } from '@angular/core';

const TRAZOS = {
  logo: 'M4 7.5L12 3L20 7.5V16.5L12 21L4 16.5V7.5ZM8.5 10L12 15.5L15.5 10',
  volver: 'M19 12H5M12 19l-7-7 7-7',
  etiqueta: 'M3 3h8l10 10-8 8L3 11zM7.5 7.5h.01',
  calendario: 'M4 5h16v16H4zM8 3v4M16 3v4M4 10h16',
  productos: 'M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73zM12 22V12M3.29 7L12 12L20.71 7M7.5 4.27l9 5.15',
  clientes: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M16 3.128a4 4 0 0 1 0 7.744M22 21v-2a4 4 0 0 0-3-3.87M5 7a4 4 0 1 0 8 0a4 4 0 1 0-8 0',
  vendedores: 'M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16M4 6h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z',
  configuracion: 'M10 5H3M12 19H3M14 3v4M16 17v4M21 12h-9M21 19h-5M21 5h-7M8 10v4M8 12H3',
  salir: 'M16 17l5-5-5-5M21 12H9M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4',
  correo: 'M3 5h18v14H3zM3 6l9 7 9-7',
  telefono: 'M5 4h4l2 5-3 2a12 12 0 005 5l2-3 5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2',
  carpeta: 'M3 6h6l2 2h10v11H3zM8 12v3M12 12v4M16 12v2',
  vacio: 'M3 13l3-8h12l3 8v6H3zM3 13h5l2 3h4l2-3h5',
  error: 'M2 2l20 20M5 12a10 10 0 015-3M2 8a15 15 0 015-3M12 5a15 15 0 0110 3M15 10a10 10 0 014 2M9 16a5 5 0 016 0M12 20h.01',
  subir: 'M7 18a5 5 0 01-1-10 7 7 0 0113 2 4 4 0 01-1 8M12 20v-9M8 14l4-4 4 4',
  buscar: 'M21 21l-4.34-4.34M3 11a8 8 0 1 0 16 0a8 8 0 1 0-16 0',
  mas: 'M5 12h14M12 5v14',
};
export type NombreIcono = keyof typeof TRAZOS;

@Component({
  selector: 'app-icono',
  template: `<svg viewBox="0 0 24 24" [attr.width]="tamano" [attr.height]="tamano" fill="none" stroke="currentColor"
    stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path [attr.d]="trazo" /></svg>`,
  styles: ':host{display:inline-flex}',
})
export class IconoComponent {
  @Input({ required: true }) nombre!: NombreIcono;
  get trazo() { return TRAZOS[this.nombre]; }
  @Input() tamano = '1.2em';
}
