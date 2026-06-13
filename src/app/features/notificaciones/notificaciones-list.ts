import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';

import { NotificationService, NotificationResponse } from '../../core/services/notification.service';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-notificaciones-list',
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatListModule
  ],
  templateUrl: './notificaciones-list.html',
  styleUrl: './notificaciones-list.css'
})
export class NotificacionesList implements OnInit {

  notifications: NotificationResponse[] = [];
  userId: number | null = null;
  loading = false;

  constructor(
    private notificationService: NotificationService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const user = this.authService.getUser();
    if (!user) {
      this.router.navigate(['/login']);
      return;
    }
    this.userId = user.userId;
    this.loadNotifications();
  }

  loadNotifications(): void {
    if (!this.userId) return;
    this.loading = true;

    this.notificationService.listarPorUsuario(this.userId).subscribe({
      next: (data) => {
        // Sort notifications by date descending if available
        this.notifications = data.sort((a, b) => {
          return new Date(b.fecha).getTime() - new Date(a.fecha).getTime();
        });
        this.loading = false;
        console.log('NOTIFICACIONES:', data);
      },
      error: (err) => {
        console.error('Error loading notifications', err);
        this.loading = false;
      }
    });
  }

  marcarComoLeida(id: number): void {
    this.notificationService.actualizarEstado(id, 'LEIDO').subscribe({
      next: () => {
        // Update state locally
        this.notifications = this.notifications.map(n => {
          if (n.id === id) {
            n.estado = 'LEIDO';
          }
          return n;
        });
      },
      error: (err) => {
        console.error('Error updating notification status', err);
      }
    });
  }

  getUnreadCount(): number {
    return this.notifications.filter(n => n.estado === 'PENDIENTE').length;
  }
}
