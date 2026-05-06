import { Routes } from '@angular/router';

import { Home } from './pages/home/home';
import { About } from './pages/about/about';
import { Contact } from './pages/contact/contact';
import { Products } from './pages/products/products';
import { ProductDetailComponent } from './pages/product-detail/product-detail';
import { NotFound } from './pages/not-found/not-found';
import { UserList } from './user-list/user-list'; // 👈 AJOUT IMPORTANT

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'about', component: About },
  { path: 'contact', component: Contact },
  { path: 'products', component: Products },
  { path: 'products/:id', component: ProductDetailComponent },

  { path: 'userlist', component: UserList }, // 👈 ICI

  { path: '**', component: NotFound }
];
