export interface LoginRequest {
  email: string;
  motDePasse: string;
}

export interface LoginResponse {
  token: string;
  role: string;
  nom: string;
  prenom: string;
  entrepriseId: number | null;
}

export interface User {
  token: string;
  role: string;
  nom: string;
  prenom: string;
  entrepriseId: number | null;
}
