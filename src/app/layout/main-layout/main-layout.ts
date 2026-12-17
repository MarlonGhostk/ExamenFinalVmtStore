import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { filter, map, startWith } from 'rxjs';
import { AuthService } from '../../core/auth/auth-service';
import { IconoComponent, NombreIcono } from '../../shared/icono/icono';

@Component({
  selector: 'app-main-layout',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, IconoComponent],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.css',
})
export class MainLayout {
  private auth = inject(AuthService);
  private router = inject(Router);

  enlaces: { ruta: NombreIcono; texto: string }[] = [
    { ruta: 'productos', texto: 'Productos' },
    { ruta: 'clientes', texto: 'Clientes' },
    { ruta: 'vendedores', texto: 'Vendedores' },
    { ruta: 'configuracion', texto: 'Configuración' },
  ];

  titulo = toSignal(
    this.router.events.pipe(
      filter((e) => e instanceof NavigationEnd),
      startWith(null),
      map(() => /^\/productos\/./.test(this.router.url) ? 'Detalle de producto' : this.enlaces.find((e) => this.router.url.startsWith('/' + e.ruta))?.texto ?? ''),
    ),
    { initialValue: '' },
  );

  cerrarSesion() {
    this.auth.logout().subscribe({
      next: () => this.router.navigate(['/login']),
      error: () =>
        this.router.navigate(['/login'], {
          state: { aviso: 'La sesión se cerró localmente, pero no se pudo confirmar con el servidor.' },
        }),
    });
  }
}
