
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { CookieService } from 'ngx-cookie-service';

interface LoginResponse {
  token: string;
  user: { email: string };
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly TOKEN_KEY = 'auth_token';
  private readonly EMAIL_KEY = 'user_email';

  private loadingSub = new BehaviorSubject<boolean>(false);
  loading$ = this.loadingSub.asObservable();

  private loggedInSub = new BehaviorSubject<boolean>(this.hasToken());
  isLoggedIn$ = this.loggedInSub.asObservable();

  private userEmailSub = new BehaviorSubject<string | null>(this.getEmail());
  userEmail$ = this.userEmailSub.asObservable();

  constructor(private http: HttpClient, private cookies: CookieService) {}

  login(email: string, password: string): Observable<LoginResponse> {
    this.loadingSub.next(true);
    return this.http.post<LoginResponse>('/api/login', { email, password }).pipe(
      tap({
        next: (res) => {
          this.cookies.set(this.TOKEN_KEY, res.token);
          this.cookies.set(this.EMAIL_KEY, res.user.email);
          this.loggedInSub.next(true);
          this.userEmailSub.next(res.user.email);
          this.loadingSub.next(false);
        },
        error: () => this.loadingSub.next(false)
      })
    );
  }

  logout(): void {
    this.cookies.delete(this.TOKEN_KEY);
    this.cookies.delete(this.EMAIL_KEY);
    this.loggedInSub.next(false);
    this.userEmailSub.next(null);
  }

  hasToken(): boolean {
    return this.cookies.check(this.TOKEN_KEY);
  }

  getToken(): string | null {
    return this.cookies.get(this.TOKEN_KEY) || null;
  }

  getEmail(): string | null {
    return this.cookies.get(this.EMAIL_KEY) || null;
  }
}
