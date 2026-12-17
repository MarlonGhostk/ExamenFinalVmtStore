import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { finalize, tap } from 'rxjs';
import { SUPABASE_URL } from '../interceptores/auth-interceptor';

interface AuthResponse {
  access_token: string;
  expires_at?: number;
  expires_in?: number;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);

  login(email: string, password: string) {
    return this.http
      .post<AuthResponse>(
        `${SUPABASE_URL}/auth/v1/token?grant_type=password`,
        { email, password }
      )
      .pipe(
        tap((res) => {
          const expiresAt = res.expires_at ??
            (res.expires_in ? Math.floor(Date.now() / 1000) + res.expires_in : null);

          if (!res.access_token || !expiresAt || expiresAt * 1000 <= Date.now()) {
            throw new Error('Supabase no devolvió una sesión vigente.');
          }

          localStorage.setItem('access_token', res.access_token);
          localStorage.setItem('access_token_expires_at', String(expiresAt));
        })
      );
  }

  logout() {
    return this.http.post<void>(`${SUPABASE_URL}/auth/v1/logout`, {}).pipe(
      finalize(() => this.clearSession())
    );
  }

  estaAutenticado(): boolean {
    const token = localStorage.getItem('access_token');
    const expiresAt = Number(localStorage.getItem('access_token_expires_at'));

    if (!token || !Number.isFinite(expiresAt) || expiresAt * 1000 <= Date.now()) {
      this.clearSession();
      return false;
    }

    return true;
  }

  private clearSession(): void {
    localStorage.removeItem('access_token');
    localStorage.removeItem('access_token_expires_at');
  }
}