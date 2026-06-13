import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatBadgeModule } from '@angular/material/badge';

import { AuthService } from '../../core/services/auth.service';
import { NotificationService } from '../../core/services/notification.service';

@Component({
  selector: 'app-navbar',
  imports: [
    CommonModule,
    RouterModule,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatBadgeModule
  ],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar implements OnInit {

  unreadCount = 0;

  constructor(
    private authService: AuthService,
    private notificationService: NotificationService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.router.events.subscribe(() => {
      this.updateUnreadCount();
    });
    this.updateUnreadCount();
  }

  isLoggedIn(): boolean {
    return this.authService.isLoggedIn();
  }

  getUserEmail(): string {
    const user = this.authService.getUser();
    return user ? user.email : '';
  }

  updateUnreadCount(): void {
    const user = this.authService.getUser();
    if (user) {
      this.notificationService.listarPorUsuario(user.userId).subscribe({
        next: (notifications) => {
          this.unreadCount = notifications.filter(n => n.estado === 'PENDIENTE').length;
        },
        error: (err) => {
          console.error('Error fetching unread count for navbar', err);
        }
      });
    } else {
      this.unreadCount = 0;
    }
  }

  logout(): void {
    this.authService.logout();
    this.unreadCount = 0;
    this.router.navigate(['/login']);
  }
}
