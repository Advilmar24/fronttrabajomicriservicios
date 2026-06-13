import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class WishlistService {

  private baseUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  agregar(productoId: number, usuarioId: number): Observable<any> {
    return this.http.post(
      `${this.baseUrl}/wishlist/agregar`,
      {
        productoId,
        usuarioId
      }
    );
  }

  listar(usuarioId: number): Observable<any> {
    return this.http.get(
      `${this.baseUrl}/wishlist/${usuarioId}`
    );
  }

  historial(usuarioId: number): Observable<any> {
    return this.http.get(
      `${this.baseUrl}/wishlist/historial/${usuarioId}`
    );
  }

  eliminar(id: number): Observable<any> {
    return this.http.delete(
      `${this.baseUrl}/wishlist/${id}`
    );
  }
}