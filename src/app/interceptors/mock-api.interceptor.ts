
import { Injectable } from '@angular/core';
import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest, HttpResponse } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { delay } from 'rxjs/operators';

@Injectable()
export class MockApiInterceptor implements HttpInterceptor {
  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    const { url, method, body } = req;

    if (url.endsWith('/api/login') && method === 'POST') {
      const { email, password } = body;
      if (password === 'password') {
        return of(new HttpResponse({ status: 200, body: { token: 'mock-jwt', user: { email } } })).pipe(delay(400));
      } else {
        return throwError(() => ({ status: 401, message: 'Invalid credentials' })).pipe(delay(300));
      }
    }

    if (url.endsWith('/api/items') && method === 'GET') {
      const items = Array.from({ length: 5 }).map((_, i) => ({
        id: i + 1,
        name: `Item ${i + 1}`,
        description: `This is item ${i + 1}`
      }));
      return of(new HttpResponse({ status: 200, body: items })).pipe(delay(600));
    }

    return next.handle(req);
  }
}
