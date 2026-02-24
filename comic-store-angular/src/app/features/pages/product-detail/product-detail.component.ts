// // product-detail.component.ts
// import { Component, OnInit } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { ActivatedRoute } from '@angular/router';
// import { ProductsService } from '../../../services/products.service'; // Aggiusta il percorso se necessario
// import { Product } from '../../../models/product.model';

// @Component({
//   selector: 'app-product-detail',
//   templateUrl: './product-detail.component.html',
//   //styleUrls: ['./product-detail.component.scss']
// })
// export class ProductDetailComponent implements OnInit {
  
//   // Il prodotto può essere un Fumetto o undefined (se non trovato)
//   product: Product | undefined; 
  
//   // Variabile per gestire il delay di 500ms del tuo service
//   isLoading: boolean = true; 

//   constructor(
//     private route: ActivatedRoute, 
//     private fumettiService: ProductsService
//   ) {}

//   ngOnInit(): void {
//     // 1. Recupera l'ID dall'URL (es. /fumetto/123 -> id = '123')
//     const id = this.route.snapshot.paramMap.get('id');

//     if (id) {
//       // 2. Chiama il metodo del service passando l'ID
//       this.fumettiService.getProductById(id).subscribe({
//         next: (datiDalService) => {
//           this.product = datiDalService; // Salva i dati
//           this.isLoading = false;        // Ferma il caricamento
//         },
//         error: (err) => {
//           console.error('Errore durante il recupero del fumetto:', err);
//           this.isLoading = false;
//         }
//       });
//     } else {
//       // Se per qualche motivo non c'è l'ID nell'URL
//       this.isLoading = false;
//     }
//   }
// }

// src/app/features/pages/product-detail/product-detail.component.ts

import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';

// 1. Importa il Service e i Modelli
import { ProductsService } from '../../../services/products.service'; // Aggiusta il percorso
import { Product } from '../../../models/product.model'; // Aggiusta il percorso

// 2. Importa i componenti specifici che stiamo per creare
import { ComicBookDetailComponent } from '../../components/comic-book-detail/comic-book-detail.component';
import { TcgDetailComponent } from '../../components/tgc-detail/tcg-detail.component';
import { ActionFigureDetailComponent } from '../../components/action-figure-detail/action-figure-detail.component';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  // 3. DICHIARA I COMPONENTI QUI (cruciale per non avere l'errore NG8001)
  imports: [CommonModule, ComicBookDetailComponent, TcgDetailComponent, ActionFigureDetailComponent],
  templateUrl: './product-detail.component.html',
  // styleUrls: ['./product-detail.component.scss']
})
export class ProductDetailComponent implements OnInit {
  
  // Usiamo i Signals per gestire i dati
  product = signal<Product | undefined>(undefined);
  isLoading = signal<boolean>(true);

  constructor(
    private route: ActivatedRoute,
    private productsService: ProductsService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.productsService.getProductById(id).subscribe({
        next: (dati) => {
          this.product.set(dati);
          this.isLoading.set(false);
        },
        error: (err) => {
          console.error(err);
          this.isLoading.set(false);
        }
      });
    } else {
      this.isLoading.set(false);
    }
  }
}