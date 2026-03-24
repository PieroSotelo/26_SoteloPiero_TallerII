import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { noop, Observable } from 'rxjs';
import { map} from 'rxjs/operators'; 

export interface Post {
  id: number;
  title: string;
  body: string;
  userId: number;
}

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  private apiUrl = 'https://jsonplaceholder.typicode.com/users';

  constructor(private http: HttpClient) { }

  getUsers() {
    return this.http.get<any[]>('https://jsonplaceholder.typicode.com/users').pipe(
      map((users: any[]) =>
        users.map(user => ({
        id: user.id,
        nombre: user.name,
        email: user.email,
        telefono: user.phone,
        ciudad: user.address?.city
      }))
    )
  );
  }

}
