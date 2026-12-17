import { HttpInterceptorFn } from '@angular/common/http';

export const SUPABASE_URL = 'https://jqazfuxqyzodeafmjhgx.supabase.co';
export const SUPABASE_KEY = 'sb_publishable_SN4UQggOtsqmkT7GHz2Ijg_xiix8zJk';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  if (!/^https?:\/\//i.test(req.url)) {
    return next(req);
  }

  const projectUrl = new URL(SUPABASE_URL);
  const requestUrl = new URL(req.url);

  if (requestUrl.origin !== projectUrl.origin) {
    return next(req);
  }

  const headers: Record<string, string> = { apikey: SUPABASE_KEY };
  const isLoginRequest = requestUrl.pathname === '/auth/v1/token';
  const token = localStorage.getItem('access_token');
  const expiresAt = Number(localStorage.getItem('access_token_expires_at'));

  if (token && Number.isFinite(expiresAt) && expiresAt * 1000 > Date.now() && !isLoginRequest) {
    headers['Authorization'] = `Bearer ${token}`;
  } else if (token && (!Number.isFinite(expiresAt) || expiresAt * 1000 <= Date.now())) {
    localStorage.removeItem('access_token');
    localStorage.removeItem('access_token_expires_at');
  }

  return next(req.clone({ setHeaders: headers }));
};