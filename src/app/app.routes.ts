import { Routes } from '@angular/router';
import { authGuard } from './core/auth/auth-guard';
import { LoginComponent } from './features/login/login';
import { ProductosComponent } from './features/productos/productos';
import { DetalleComponent } from './features/detalle/detalle';
import { ClientesComponent } from './features/clientes/clientes';
import { VendedoresComponent } from './features/vendedores/vendedores';
import { ConfiguracionComponent } from './features/configuracion/configuracion';
import { MainLayout } from './layout/main-layout/main-layout';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  {
    path: '',
    component: MainLayout,
    canActivate: [authGuard],
    canActivateChild: [authGuard],
    children: [
      { path: 'productos', component: ProductosComponent },
      { path: 'productos/:id', component: DetalleComponent },
      { path: 'clientes', component: ClientesComponent },
      { path: 'vendedores', component: VendedoresComponent },
      { path: 'configuracion', component: ConfiguracionComponent },
    ]
  },
  { path: '', redirectTo: 'productos', pathMatch: 'full' },
  { path: '**', redirectTo: 'productos' }
];