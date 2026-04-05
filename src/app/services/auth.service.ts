import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { LoginRequest, LoginResponse } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = 'http://localhost:8089/api/auth';

  constructor(private http: HttpClient) {}

  // ✅ Login
  login(request: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.apiUrl}/login`, request);
  }

  // ✅ Sauvegarder le token
  saveToken(response: LoginResponse): void {
    localStorage.setItem('token', response.token);
    localStorage.setItem('role', response.role);
    localStorage.setItem('nom', response.nom);
    localStorage.setItem('prenom', response.prenom);
    if (response.entrepriseId) {
      localStorage.setItem('entrepriseId', response.entrepriseId.toString());
    }
  }

  // ✅ Récupérer le token
  getToken(): string | null {
    return localStorage.getItem('token');
  }

  // ✅ Récupérer le rôle
  getRole(): string | null {
    return localStorage.getItem('role');
  }

  // ✅ Vérifier si connecté
  isLoggedIn(): boolean {
    return this.getToken() !== null;
  }

  // ✅ Déconnexion
  logout(): void {
    localStorage.clear();
  }

  // ✅ Redirection par rôle
  getRedirectUrl(): string {
    const role = this.getRole();
    switch (role) {
      case 'ADMIN_PLATEFORME':
        return '/admin/dashboard';
      case 'RESPONSABLE_ENTREPRISE':
        return '/responsable/dashboard';
      case 'EMPLOYE_ENTREPRISE':
        return '/employe/dashboard';
      case 'ETAT':
        return '/etat/dashboard';
      default:
        return '/login';
    }
  }
}
