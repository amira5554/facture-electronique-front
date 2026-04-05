import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {

  nom: string = '';
  prenom: string = '';
  role: string = '';

  stats = {
    entreprises: 0,
    utilisateurs: 0,
    factures: 0
  };

  private apiUrl = 'http://localhost:8089/api';

  constructor(
    private authService: AuthService,
    private router: Router,
    private http: HttpClient
  ) {}

  ngOnInit(): void {
    this.nom = localStorage.getItem('nom') || '';
    this.prenom = localStorage.getItem('prenom') || '';
    this.role = localStorage.getItem('role') || '';
    this.loadStats();
  }

  getHeaders() {
    return new HttpHeaders({
      'Authorization': `Bearer ${this.authService.getToken()}`
    });
  }

  loadStats(): void {
    const headers = this.getHeaders();

    this.http.get<any[]>(`${this.apiUrl}/entreprises`, { headers })
      .subscribe({
        next: (data) => this.stats.entreprises = data.length,
        error: (err) => console.error(err)
      });

    this.http.get<any[]>(`${this.apiUrl}/utilisateurs`, { headers })
      .subscribe({
        next: (data) => this.stats.utilisateurs = data.length,
        error: (err) => console.error(err)
      });

    this.http.get<any[]>(`${this.apiUrl}/factures`, { headers })
      .subscribe({
        next: (data) => this.stats.factures = data.length,
        error: (err) => console.error(err)
      });
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
