import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

 
  private baseUrl = 'http://localhost:8085/api/auth';

  constructor(private http: HttpClient) {}

  // 🔐 LOGIN
 login(data: any) {
  return this.http.post(`${this.baseUrl}/login`, data); // ❌ REMOVE responseType: 'text'
}

  // 📝 REGISTER
  register(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/register`, data);
  }

  logout() {
    localStorage.clear(); // removes token + role
  }
}
