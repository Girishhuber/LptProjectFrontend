import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { loginresmodel } from '../../models/login-response-model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private baseUrl = 'https://localhost:7174/api/auth';

  constructor(private http: HttpClient) {}

  register(data: any) {
    return this.http.post(`${this.baseUrl}/login`, data, {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
      }),
    });
  }

  login(data: any) {
    return this.http.post<loginresmodel>(`${this.baseUrl}/login`, data, {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
      }),
    });
  }

  refreshToken() {
    return this.http.post(`${this.baseUrl}/refresh`, {
      refreshToken: localStorage.getItem('refreshToken'),
    });
  }

  saveToken(token: string) {
    console.log(token);

    localStorage.setItem('token', token);
  }

  saveRefreshToken(token: string) {
    console.log(token);
    localStorage.setItem('refreshToken', token);
  }

  getToken() {
    return localStorage.getItem('token');
  }

  logout() {
    localStorage.clear();
  }

  isTokenExpired(token: string): boolean {
    const payload = JSON.parse(atob(token.split('.')[1]));
    return Date.now() >= payload.exp * 1000;
  }

  getUserRole(): string | null {
    const token = this.getToken();

    if (!token) return null;

    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      console.log(payload.role);

      return payload.role || null;
    } catch (error) {
      console.error('Invalid token format', error);
      return null;
    }
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }
}
