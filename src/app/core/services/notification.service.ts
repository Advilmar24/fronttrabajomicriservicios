import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface NotificationResponse {
  id: number;
  usuarioId: number;
  productoId: number;
  mensaje: string;
  fecha: string;
  estado: string;
}

@Injectable({
  providedIn: 'root'
})
export class NotificationService {

  private baseUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  crear(usuarioId: number, productoId: number, mensaje: string): Observable<any> {
    return this.http.post(`${this.baseUrl}/notificaciones/crear`, {
      usuarioId,
      ProductoId: productoId, // Backend uses private Long ProductoId
      productoId,             // Just in case
      mensaje,
      fecha: new Date().toISOString(),
      estado: 'PENDIENTE'
    });
  }

  listarPorUsuario(usuarioId: number): Observable<NotificationResponse[]> {
    return this.http.get<NotificationResponse[]>(
      `${this.baseUrl}/notificaciones/${usuarioId}`
    );
  }

  actualizarEstado(id: number, nuevoEstado: string): Observable<NotificationResponse> {
    const params = new HttpParams().set('nuevoEstado', nuevoEstado);
    return this.http.put<NotificationResponse>(
      `${this.baseUrl}/notificaciones/${id}/estado`,
      {},
      { params }
    );
  }
}
