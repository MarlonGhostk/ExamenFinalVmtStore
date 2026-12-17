import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Persona, StoreService } from '../../core/servicios/store-service';
import { EstadoComponent } from '../../shared/estado/estado';
import { IconoComponent } from '../../shared/icono/icono';
import { BuscadorComponent } from '../../shared/buscador/buscador';

@Component({
  selector: 'app-vendedores',
  standalone: true,
  imports: [FormsModule, EstadoComponent, IconoComponent, BuscadorComponent],
  templateUrl: './vendedores.html',
  styleUrl: './vendedores.css'
})
export class VendedoresComponent implements OnInit {
  private store = inject(StoreService);
  private cdr = inject(ChangeDetectorRef);

  vendedores: Persona[] = [];
  busqueda = '';
  cargando = true;
  error = '';

  ngOnInit() {
    this.cargar();
  }

  cargar() {
    this.cargando = true;
    this.error = '';
    this.store.getVendedores().subscribe({
      next: (data) => {
        this.vendedores = data;
        this.cargando = false;
        this.cdr.markForCheck();
      },
      error: () => {
        this.error = 'No se pudieron cargar los vendedores.';
        this.cargando = false;
        this.cdr.markForCheck();
      }
    });
  }

  get filtrados() {
    const q = this.normalizar(this.busqueda);
    if (!q) return this.vendedores;
    return this.vendedores.filter((v) => this.normalizar(v.name).includes(q));
  }

  private normalizar(valor: string): string {
    return valor.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase().replace(/\s+/g, '');
  }

  iniciales(nombre: string): string {
    return (nombre || '')
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((p) => p[0]?.toUpperCase() || '')
      .join('');
  }
}