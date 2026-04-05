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
  entrepriseId: string = '';

  stats = {
    totalFactures: 0,
    facturesEnAttente: 0,
    facturesValidees: 0,
    facturesRejetees: 0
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
    this.entrepriseId = localStorage.getItem('entrepriseId') || '';
    this.loadStats();
  }

  getHeaders() {
    return new HttpHeaders({
      'Authorization': `Bearer ${this.authService.getToken()}`
    });
  }

  loadStats(): void {
    const headers = this.getHeaders();
    this.http.get<any[]>(
      `${this.apiUrl}/factures/entreprise/${this.entrepriseId}`,
      { headers }
    ).subscribe({
      next: (data) => {
        this.stats.totalFactures = data.length;
        this.stats.facturesEnAttente = data.filter(f => f.statut === 'SOUMISE').length;
        this.stats.facturesValidees = data.filter(f => f.statut === 'VALIDEE').length;
        this.stats.facturesRejetees = data.filter(f => f.statut === 'REJETEE').length;
      },
      error: (err) => console.error(err)
    });
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
