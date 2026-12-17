import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/auth/auth-service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {
  private auth = inject(AuthService);
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef);

  aviso: string = history.state?.aviso ?? '';
  email = '';
  password = '';
  mensajeEstado = 'Ingresa tus credenciales para continuar.';
  cargando = false;

  ingresar() {
    const email = this.email.trim();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !this.password) {
      this.mensajeEstado = 'Ingresa un correo válido y una contraseña.';
      return;
    }

    this.cargando = true;
    this.mensajeEstado = 'Iniciando sesión...';

    this.auth.login(email, this.password).subscribe({
      next: () => {
        this.cargando = false;
        this.router.navigate(['/productos']);
      },
      error: () => {
        this.mensajeEstado = 'Credenciales inválidas o error de conexión.';
        this.cargando = false;
        this.cdr.markForCheck();
      }
    });
  }
}