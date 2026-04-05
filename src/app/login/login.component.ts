import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthService } from '../services/auth.service';
import { LoginRequest } from '../models/user.model';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  email: string = '';
  motDePasse: string = '';
  errorMessage: string = '';
  isLoading: boolean = false;
  showPassword: boolean = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onSubmit(): void {
    this.errorMessage = '';
    this.isLoading = true;

    const request: LoginRequest = {
      email: this.email,
      motDePasse: this.motDePasse
    };

    this.authService.login(request).subscribe({
      next: (response: any) => {
        this.authService.saveToken(response);
        const redirectUrl = this.authService.getRedirectUrl();
        this.router.navigate([redirectUrl]);
        this.isLoading = false;
      },
      error: (err: any) => {
        this.errorMessage = 'Email ou mot de passe incorrect';
        this.isLoading = false;
      }
    });
  }
}
