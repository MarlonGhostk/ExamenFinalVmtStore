import { HttpRequest, HttpResponse } from '@angular/common/http';
import { authInterceptor, SUPABASE_KEY, SUPABASE_URL } from './auth-interceptor';
import { of } from 'rxjs';

describe('authInterceptor', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  function intercept(request: HttpRequest<unknown>): HttpRequest<unknown> {
    let forwardedRequest = request;
    authInterceptor(request, (nextRequest) => {
      forwardedRequest = nextRequest;
      return of(new HttpResponse());
    }).subscribe();
    return forwardedRequest;
  }

  it('adds the project key and a current JWT only to Supabase requests', () => {
    localStorage.setItem('access_token', 'current-token');
    localStorage.setItem(
      'access_token_expires_at',
      String(Math.floor(Date.now() / 1000) + 3600)
    );

    const request = intercept(new HttpRequest('GET', `${SUPABASE_URL}/rest/v1/exam_products`));

    expect(request.headers.get('apikey')).toBe(SUPABASE_KEY);
    expect(request.headers.get('Authorization')).toBe('Bearer current-token');
  });

  it('does not send credentials to other origins', () => {
    localStorage.setItem('access_token', 'current-token');
    localStorage.setItem(
      'access_token_expires_at',
      String(Math.floor(Date.now() / 1000) + 3600)
    );

    const request = intercept(new HttpRequest('GET', 'https://example.com/data'));

    expect(request.headers.has('apikey')).toBe(false);
    expect(request.headers.has('Authorization')).toBe(false);
  });

  it('does not attach credentials to relative URLs', () => {
    const request = intercept(new HttpRequest('GET', '/api/health'));

    expect(request.headers.has('apikey')).toBe(false);
    expect(request.headers.has('Authorization')).toBe(false);
  });

  it('does not attach the previous JWT to the login request', () => {
    localStorage.setItem('access_token', 'current-token');
    localStorage.setItem(
      'access_token_expires_at',
      String(Math.floor(Date.now() / 1000) + 3600)
    );

    const request = intercept(
      new HttpRequest('POST', `${SUPABASE_URL}/auth/v1/token?grant_type=password`, {})
    );

    expect(request.headers.get('apikey')).toBe(SUPABASE_KEY);
    expect(request.headers.has('Authorization')).toBe(false);
  });

  it('does not attach an expired JWT', () => {
    localStorage.setItem('access_token', 'expired-token');
    localStorage.setItem(
      'access_token_expires_at',
      String(Math.floor(Date.now() / 1000) - 60)
    );

    const request = intercept(new HttpRequest('GET', `${SUPABASE_URL}/rest/v1/exam_products`));

    expect(request.headers.get('apikey')).toBe(SUPABASE_KEY);
    expect(request.headers.has('Authorization')).toBe(false);
    expect(localStorage.getItem('access_token')).toBeNull();
  });
});
