import { Routes } from '@angular/router';
import { ProductsComponent } from './products/products.component';
import { ClientsComponent } from './clients/clients.component';

export const routes: Routes = [
  { path: 'products', component: ProductsComponent },
  { path: 'clients', component: ClientsComponent },
  { path: '', redirectTo: 'products', pathMatch: 'full' }
];
