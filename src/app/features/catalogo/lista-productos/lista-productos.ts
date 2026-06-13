import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';

import { ProductService, Product } from '../../../core/services/product.service';
import { WishlistService } from '../../../core/services/wishlist.service';
import { AuthService } from '../../../core/services/auth.service';
import { NotificationService } from '../../../core/services/notification.service';

@Component({
  selector: 'app-lista-productos',
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule
  ],
  templateUrl: './lista-productos.html',
  styleUrl: './lista-productos.css'
})
export class ListaProductos implements OnInit {

  productos: Product[] = [];

  constructor(
    private productService: ProductService,
    private wishlistService: WishlistService,
    private authService: AuthService,
    private notificationService: NotificationService
  ) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.productService.getProducts().subscribe({
      next: (data) => {
        this.productos = data;
        console.log('PRODUCTOS:', data);
      },
      error: (err) => {
        console.error('Error cargando productos', err);
      }
    });
  }

  agregarWishlist(productoId: number, nombreProducto: string): void {
    const user = this.authService.getUser();
    if (!user) {
      alert('Debes iniciar sesión para agregar productos a tu lista de deseos.');
      return;
    }

    const usuarioId = user.userId;

    this.wishlistService.agregar(productoId, usuarioId).subscribe({
      next: () => {
        alert(`"${nombreProducto}" agregado a tu wishlist.`);
        // Optionally trigger a notification
        this.notificationService.crear(
          usuarioId,
          productoId,
          `Has agregado "${nombreProducto}" a tu lista de deseos.`
        ).subscribe({
          next: () => console.log('Notificación de wishlist creada'),
          error: (err) => console.error('Error creando notificación', err)
        });
      },
      error: (err) => {
        console.error(err);
        alert('Error al agregar el producto a la wishlist.');
      }
    });
  }
}
