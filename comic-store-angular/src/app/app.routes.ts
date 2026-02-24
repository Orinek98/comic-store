import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./features/pages/home/home.component').then(m => m.HomeComponent),
        title: 'Home'
    },
    
    {
        path: 'product/:id',
        loadComponent: () => import('./features/pages/product-detail/product-detail.component').then(m => m.ProductDetailComponent),
        title: 'Dettaglio Prodotto'
    },

    {
        path: '**',
        redirectTo: '',
    }

];
