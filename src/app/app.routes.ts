import { Routes } from '@angular/router';
import { HomeComponent } from './site/home/home';
import { ProductsComponent } from './site/products/products';
import { About } from './site/about/about';
import { Contact } from './site/contact/contact';
import { PageNotFound } from './site/page-not-found/page-not-found';
import { Admin } from './admin/admin';
import { Gestprod } from './admin/gestprod/gestprod';
import { Homeadm } from './admin/homeadm/homeadm';

export const routes: Routes = [
  {
    path: 'home',
    component: HomeComponent,
    children: [
      { path: 'products', component: ProductsComponent },
      { path: 'category/:id', component: ProductsComponent },
      { path: 'about', component: About },
      { path: 'contact', component: Contact },
      { path: '', redirectTo: 'products', pathMatch: 'full' }
    ]
  },
  {
    path: 'admin',
    component: Admin,
    children: [
      { path: 'gestprod', component: Gestprod },
      { path: 'homeadm', component: Homeadm },
      { path: '', redirectTo: 'homeadm', pathMatch: 'full' }
    ]
  },
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: '**', component: PageNotFound }
];
