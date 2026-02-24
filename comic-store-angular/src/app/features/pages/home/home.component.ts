import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ProductCardComponent } from '../../../shared/components/product-card/product-card.component';
import { ProductsService } from '../../../services/products.service';
import { Product } from '../../../models/product.model';

@Component({
  selector: 'app-home',
  standalone: true,
  // Dichiariamo quali altri componenti o moduli usiamo in questa pagina
  imports: [ProductCardComponent, RouterModule], 
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  // Iniezione delle dipendenze moderna
  private productsService = inject(ProductsService);

  // Signals per gestire i dati della pagina
  latestProducts = signal<Product[]>([]);
  isLoading = signal<boolean>(true);

  ngOnInit() {
    this.fetchLatestReleases();
  }

  fetchLatestReleases() {
    // Simuliamo la chiamata API al backend tramite il servizio
    this.productsService.getLatestReleases().subscribe({
      next: (products) => {
        this.latestProducts.set(products); // Aggiorniamo il signal con i dati
        this.isLoading.set(false);      // Fermiamo il caricamento
      },
      error: (err) => {
        console.error('Errore durante il recupero dei prodotti:', err);
        this.isLoading.set(false);
      }
    });
  }
}