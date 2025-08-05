import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { AuthService } from './auth.service'; // Assure-toi que le chemin est correct

@Injectable({
  providedIn: 'root'
})
export class DocumentService {
  private baseUrl = 'http://localhost:1278/api/documents';

  constructor(private http: HttpClient, private authService: AuthService) {}

  uploadDocument(file: File, tags: string, domaineName: string) {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('tags', tags);
    formData.append('domaineName', domaineName);

    const token = this.authService.getToken();

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });

    return this.http.post(`${this.baseUrl}/upload`, formData, { headers });
  }

  getDocuments() {
    const token = this.authService.getToken();

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });

    return this.http.get<any[]>(this.baseUrl, { headers });
  }

  // document.service.ts
downloadDocument(id: number) {
  const token = this.authService.getToken();
  const headers = new HttpHeaders({
    Authorization: `Bearer ${token}`
  });

  return this.http.get(`${this.baseUrl}/download/${id}`, {
    headers,
    responseType: 'blob'
  });
}

deleteDocument(id: number) {
  const token = this.authService.getToken();
  const headers = new HttpHeaders({
    Authorization: `Bearer ${token}`
  });

  return this.http.delete(`${this.baseUrl}/${id}`, { headers });
}



updateTags(id: number, newTags: string) {
  const token = this.authService.getToken();
  const headers = new HttpHeaders({
    Authorization: `Bearer ${token}`,
    'Content-Type': 'text/plain' 
  });

  return this.http.put(`${this.baseUrl}/${id}/tags`, newTags, { headers });
}


}
