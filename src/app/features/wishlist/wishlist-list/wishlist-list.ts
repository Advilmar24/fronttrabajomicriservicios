import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTabsModule } from '@angular/material/tabs';
import { MatTableModule } from '@angular/material/table';

import { WishlistService } from '../../../core/services/wishlist.service';
import { ProductService, Product } from '../../../core/services/product.service';
import { AuthService } from '../../../core/services/auth.service';
import { NotificationService } from '../../../core/services/notification.service';

export interface WishlistItemDetail {
  wishlistId: number;
  productId: number;
  estado: string;
  fechaAgregado: string;
  nombre: string;
  descripcion: string;
  precio: number;
  categoria: string;
}

export interface HistoryItemDetail {
  id: number;
  wishlistId: number;
  productoId: number;
  nombreProducto: string;
  accion: string;
  fecha: string;
}

@Component({
  selector: 'app-wishlist-list',
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatTabsModule,
    MatTableModule
  ],
  templateUrl: './wishlist-list.html',
  styleUrl: './wishlist-list.css'
})
export class WishlistList implements OnInit {

  wishlistItems: WishlistItemDetail[] = [];
  historyItems: HistoryItemDetail[] = [];
  products: Product[] = [];
  userId: number | null = null;
  loading = false;

  historyDisplayedColumns: string[] = ['producto', 'accion', 'fecha'];

  constructor(
    private wishlistService: WishlistService,
    private productService: ProductService,
    private authService: AuthService,
    private notificationService: NotificationService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const user = this.authService.getUser();
    if (!user) {
      this.router.navigate(['/login']);
      return;
    }
    this.userId = user.userId;
    this.loadWishlistAndProducts();
  }

  loadWishlistAndProducts(): void {
    if (!this.userId) return;
    this.loading = true;

    // Load products first, then load wishlist
    this.productService.getProducts().subscribe({
      next: (productsData) => {
        this.products = productsData;
        this.fetchWishlist();
        this.fetchHistory();
      },
      error: (err) => {
        console.error('Error loading products for wishlist details', err);
        this.fetchWishlist();
        this.fetchHistory();
      }
    });
  }

  fetchWishlist(): void {
    if (!this.userId) return;

    this.wishlistService.listar(this.userId).subscribe({
      next: (wishlistData: any[]) => {
        this.wishlistItems = wishlistData.map((item) => {
          const product = this.products.find((p) => p.id === item.productoId);
          return {
            wishlistId: item.id,
            productId: item.productoId,
            estado: item.estado,
            fechaAgregado: item.fechaAgregado,
            nombre: product ? product.nombre : `Producto #${item.productoId}`,
            descripcion: product ? product.descripcion : 'Sin descripción disponible',
            precio: product ? product.precio : 0,
            categoria: product ? product.categoria : 'General'
          };
        });
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading wishlist items', err);
        this.loading = false;
      }
    });
  }

  fetchHistory(): void {
    if (!this.userId) return;

    this.wishlistService.historial(this.userId).subscribe({
      next: (historyData: any[]) => {
        this.historyItems = historyData.map((item) => {
          const product = this.products.find((p) => p.id === item.productoId);
          return {
            id: item.id || item.Id,
            wishlistId: item.wishListId,
            productoId: item.productoId,
            nombreProducto: product ? product.nombre : `Producto #${item.productoId}`,
            accion: item.accion,
            fecha: item.fecha
          };
        });
      },
      error: (err) => {
        console.error('Error fetching wishlist history', err);
      }
    });
  }

  eliminarItem(wishlistId: number, productName: string, productId: number): void {
    if (confirm(`¿Estás seguro de que deseas eliminar "${productName}" de tu wishlist?`)) {
      this.wishlistService.eliminar(wishlistId).subscribe({
        next: () => {
          alert('Producto eliminado de la wishlist.');
          this.loadWishlistAndProducts();

          // Trigger notification of deletion
          if (this.userId) {
            this.notificationService.crear(
              this.userId,
              productId,
              `Has eliminado "${productName}" de tu lista de deseos.`
            ).subscribe({
              next: () => console.log('Notificación de eliminación creada'),
              error: (err) => console.error('Error creando notificación', err)
            });
          }
        },
        error: (err) => {
          console.error(err);
          alert('Error al eliminar el producto.');
        }
      });
    }
  }
}
