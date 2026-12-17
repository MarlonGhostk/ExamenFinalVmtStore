import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Persona, StoreService } from '../../core/servicios/store-service';
import { EstadoComponent } from '../../shared/estado/estado';
import { IconoComponent } from '../../shared/icono/icono';
import { BuscadorComponent } from '../../shared/buscador/buscador';


@Component({
  selector: 'app-clientes',
  standalone: true,
  imports: [FormsModule, EstadoComponent, IconoComponent, BuscadorComponent],
  templateUrl: './clientes.html',
  styleUrl: './clientes.css'
})
export class ClientesComponent implements OnInit {
  private store = inject(StoreService);
  private cdr = inject(ChangeDetectorRef);

  clientes: Persona[] = [];
  busqueda = '';
  cargando = true;
  error = '';

  ngOnInit() {
    this.cargar();
  }

  cargar() {
    this.cargando = true;
    this.error = '';
    this.store.getClientes().subscribe({
      next: (data) => {
        this.clientes = data;
        this.cargando = false;
        this.cdr.markForCheck();
      },
      error: () => {
        this.error = 'No se pudieron cargar los clientes.';
        this.cargando = false;
        this.cdr.markForCheck();
      }
    });
  }

  get filtrados() {
    const q = this.normalizar(this.busqueda);
    if (!q) return this.clientes;
    return this.clientes.filter((c) => this.normalizar(c.name).includes(q));
  }

  private normalizar(valor: string): string {
    return valor.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase().replace(/\s+/g, '');
  }

  get activos() {
    return this.filtrados.filter((c) => c.active).length;
  }

  get inactivos() {
    return this.filtrados.filter((c) => !c.active).length;
  }
}