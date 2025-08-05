import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { JwtHelperService } from '@auth0/angular-jwt';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:1278/api/auth/login';
  private jwtHelper = new JwtHelperService();
   private clientId = 'tag-rest-api';

  constructor(private http: HttpClient, private router: Router) {}

  login(credentials: { username: string; password: string }) {
    return this.http.post<any>(this.apiUrl, credentials);
  }

  saveToken(token: string) {
    localStorage.setItem('token', token);
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  getRole(): string | null {
    const token = this.getToken();
    if (token) {
      const decodedToken = this.jwtHelper.decodeToken(token);
      const roles = decodedToken.realm_access?.roles || [];
      return roles.includes('admin') ? 'admin' : 'user';
    }
    return null;
  }

  isAuthenticated(): boolean {
    const token = this.getToken();
    return token != null && !this.jwtHelper.isTokenExpired(token);
  }

  logout() {
    localStorage.removeItem('token');
    this.router.navigate(['/auth/login']);
  }

  getUsername(): string | null {
  const token = this.getToken();
  if (token) {
    const decodedToken = this.jwtHelper.decodeToken(token);
    return decodedToken.preferred_username || decodedToken.username || null;
  }
  return null;
}

  getDecodedToken(): any {
    const token = this.getToken();
    if (!token) return null;
    return this.jwtHelper.decodeToken(token);
  }

  getClientRoles(): string[] {
    const decoded = this.getDecodedToken();
    if (!decoded || !decoded.resource_access) return [];
    return decoded.resource_access[this.clientId]?.roles || [];
  }

 getPermissionsFromRoles(): { [domaine: string]: string[] } {
  const roles = this.getClientRoles();
  const result: { [key: string]: string[] } = {};

  roles.forEach(role => {
    if (role.startsWith('client_')) return; // ignore client_user, client_admin

    const parts = role.split('_');
    if (parts.length >= 2) {
      const domaine = parts[0];
      const action = parts.slice(1).join('_');

      if (!result[domaine]) result[domaine] = [];
      result[domaine].push(action);
    }
  });

  return result;
}


hasPermission(domaine: string, action: string): boolean {
  const roles = this.getClientRoles();
  if (roles.includes('client_admin')) return true;

  const perms = this.getPermissionsFromRoles();
  return perms[domaine]?.includes(action) ?? false;
}



}
