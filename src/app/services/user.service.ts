import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { AuthService } from './auth.service';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private apiUrl = 'http://localhost:1278/api/admin/createUser';

  constructor(private http: HttpClient, private authService: AuthService) {}

  getUserDetails(username: string): Observable<any> {
    const headers = new HttpHeaders({
      Authorization: `Bearer ${this.authService.getToken()}`
    });

    return this.http.get(`http://localhost:1278/api/admin/user/${username}`, { headers });
  }


  getAllUsers(): Observable<any[]> {
    const headers = new HttpHeaders({
      Authorization: `Bearer ${this.authService.getToken()}`
    });
    return this.http.get<any[]>('http://localhost:1278/api/admin/users', { headers });
  }

  updateUser(id: number, userData: any): Observable<any> {
    const headers = new HttpHeaders({
      Authorization: `Bearer ${this.authService.getToken()}`
    });
    return this.http.put(`http://localhost:1278/api/admin/updateUser/${id}`, userData, { headers });
  }


  deleteUser(id: number): Observable<any> {
    const headers = new HttpHeaders({
      Authorization: `Bearer ${this.authService.getToken()}`
    });
    return this.http.delete(`http://localhost:1278/api/admin/users/${id}`, { headers });
  }

  getDomaines() {
    const headers = new HttpHeaders({
      Authorization: `Bearer ${this.authService.getToken()}`
    });
    return this.http.get<any[]>('http://localhost:1278/api/domaines', { headers });
  }

  getActions() {
    const headers = new HttpHeaders({
      Authorization: `Bearer ${this.authService.getToken()}`
    });
    return this.http.get<any[]>('http://localhost:1278/api/actions', { headers });
  }

  createUser(userData: any): Observable<any> {
    const token = this.authService.getToken();

    if (!token) {
      console.error('Aucun token trouvé. Impossible de créer un utilisateur.');
      return new Observable(observer => {
        observer.error('Token non trouvé');
      });
    }

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });

    return this.http.post(this.apiUrl, userData, { headers });
  }

}
