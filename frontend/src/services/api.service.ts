import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { environment } from "src/environments/environment";

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  constructor(private http: HttpClient) { }

  async login(data: any) {
    return this.http.post(`${environment.apiUrl}/loginUser`, data).toPromise();
  }

  async signup(data: any) {
    return this.http.post(`${environment.apiUrl}/createUser`, data).toPromise();
  }

  async getAllUsers() {
    const token: any = localStorage.getItem('token');
    const headers = new HttpHeaders().set('token', token);
    return this.http.get(`${environment.apiUrl}/getUsers`, { headers }).toPromise();
  }

  async deleteUser(data: any){
    const token: any = localStorage.getItem('token');
    const headers = new HttpHeaders().set('token', token);
    return this.http.post(`${environment.apiUrl}/deleteUser`, data, { headers }).toPromise();
  }

  async saveDesign(data: any) {
    const token: any = localStorage.getItem('token');
    const headers = new HttpHeaders().set('token', token);
    return this.http.post(`${environment.apiUrl}/createDesign`, data, { headers }).toPromise();
  }

  async getAllDesigns() {
    const token: any = localStorage.getItem('token');
    const headers = new HttpHeaders().set('token', token);
    return this.http.get(`${environment.apiUrl}/getAllDesigns`, { headers }).toPromise();
  }

  async deleteDesign(data: any) {
    const token: any = localStorage.getItem('token');
    const headers = new HttpHeaders().set('token', token);
    return this.http.post(`${environment.apiUrl}/deleteDesign`, data, { headers }).toPromise();
  }

  async getDesign(data: any) {
    const token: any = localStorage.getItem('token');
    const headers = new HttpHeaders().set('token', token);
    return this.http.post(`${environment.apiUrl}/getDesign`, data, { headers }).toPromise();
  }

  async updateDesign(data: any) {
    const token: any = localStorage.getItem('token');
    const headers = new HttpHeaders().set('token', token);
    return this.http.post(`${environment.apiUrl}/updateDesign`, data, { headers }).toPromise();
  }

  async sendQuery(data: any) {
    return this.http.post(`${environment.apiUrl}/sendQuery`, data).toPromise();
  }
}