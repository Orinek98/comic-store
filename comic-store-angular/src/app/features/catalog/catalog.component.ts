// import { Component, OnInit, inject, signal } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { ComicCardComponent } from '../../shared/components/comic-card/comic-card.component';
// import { Comic } from '../../models/comic.model';
// import { CartService } from '../../core/services/cart.service';
// import { ComicService } from '../../core/services/comic.service'; // Ipotetico servizio API

// @Component({
//   selector: 'app-catalog',
//   standalone: true,
//   // Importiamo CommonModule (per pipe base) e il nostro componente figlio
//   imports: [CommonModule, ComicCardComponent], 
//   templateUrl: './catalog.component.html',
//   styleUrls: ['./catalog.component.scss']
// })
// export class CatalogComponent implements OnInit {
  
//   // 1. Iniezione dipendenze (stile moderno)
//   private comicService = inject(ComicService);
//   private cartService = inject(CartService);

//   // 2. Stato del componente (usiamo i Signals per reattività o variabili semplici)
//   comics = signal<Comic[]>([]); 
//   isLoading = signal<boolean>(true);
//   errorMessage = signal<string>('');

//   ngOnInit() {
//     this.loadComics();
//   }

//   // 3. Metodo per caricare i dati
//   loadComics() {
//     this.isLoading.set(true);
    
//     // Ipotetica chiamata HTTP che ritorna un Observable
//     this.comicService.getComics().subscribe({
//       next: (data) => {
//         this.comics.set(data);
//         this.isLoading.set(false);
//       },
//       error: (err) => {
//         this.errorMessage.set('Impossibile caricare i fumetti. Riprova più tardi.');
//         this.isLoading.set(false);
//       }
//     });
//   }

//   // 4. Gestione eventi che arrivano dai figli o dalla UI
//   onAddToCart(comic: Comic) {
//     this.cartService.addToCart(comic);
//     // Opzionale: Mostra una notifica "Toast" (es. "Naruto aggiunto al carrello")
//     console.log(`${comic.title} aggiunto!`); 
//   }

//   onSearch(event: Event) {
//     const query = (event.target as HTMLInputElement).value;
//     // Qui chiameresti il servizio per filtrare, o filtreresti l'array locale
//     // this.comicService.searchComics(query)...
//   }
// }