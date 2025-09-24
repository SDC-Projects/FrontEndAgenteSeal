import { isPlatformBrowser } from '@angular/common';
import { Inject, Injectable, PLATFORM_ID } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';

import { LoginResponse, ChangePasswordPayload } from '../models/auth.models';
import { environment } from '../../environments/environment'; 

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = environment.apiUrl;
  private isBrowser: boolean;

  constructor(
    private http: HttpClient,
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  /**
   * Realiza el login y devuelve el token de acceso.
   */
  login(email: string, password: string): Observable<LoginResponse> {
    const body = { user: email, password };
    return this.http.post<LoginResponse>(`${this.apiUrl}/login`, body);
  }

  /**
   * Envía la petición para cambiar la contraseña del usuario.
   */
  changePassword(data: ChangePasswordPayload): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/login/change-password`, data);
  }

  logout(): void {
    if (this.isBrowser) {
      localStorage.removeItem('authToken');
      localStorage.removeItem('userEmail');
    }
    this.router.navigate(['/login']);
  }

  isAuthenticated(): boolean {
    if (this.isBrowser) {
      return !!localStorage.getItem('authToken');
    }
    return false;
  }
}