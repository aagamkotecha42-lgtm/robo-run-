import { Routes } from '@angular/router';

import { NotFound } from './error-routing/not-found/not-found';
import { UncaughtError } from './error-routing/error/uncaught-error';
import { HomeComponent } from './home/home.component';
import { ShopComponent } from './shop/shop.component';
import { PrintServiceComponent } from './print-service/print-service.component';
import { CartComponent } from './cart/cart.component';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'error', component: UncaughtError },
  { path: 'home', component: HomeComponent, data: { text: 'Home' } },
  { path: 'shop', component: ShopComponent, data: { text: 'Shop' } },
  { path: 'print-service', component: PrintServiceComponent, data: { text: 'Print-Service' } },
  { path: 'cart', component: CartComponent, data: { text: 'Cart' } },
  { path: '**', component: NotFound } // must always be last
];
