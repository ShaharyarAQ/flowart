import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable()
export class RouteService {
  constructor(private http: HttpClient) { }

  // testApi(){
  //   return this.http.get('http://localhost:3000/test-api');
  // }

  // login(username: string, password: string){
  //   return this.http.post('http://localhost:3000/login', {username, password});
  // }
}
