import { Routes } from '@angular/router';

import { Login } from './features/auth/login/login';
import { Register } from './features/auth/register/register';

import { ListaProductos } from './features/catalogo/lista-productos/lista-productos';

import { WishlistList } from './features/wishlist/wishlist-list/wishlist-list';
import { NotificacionesList } from './features/notificaciones/notificaciones-list';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },

  {
    path: 'login',
    component: Login
  },

  {
    path: 'register',
    component: Register
  },

  {
    path: 'catalogo',
    component: ListaProductos
  },

  {
    path: 'wishlist',
    component: WishlistList
  },

  {
    path: 'notificaciones',
    component: NotificacionesList
  }

];