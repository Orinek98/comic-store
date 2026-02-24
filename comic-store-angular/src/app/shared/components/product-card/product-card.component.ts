import { Component, input, output } from '@angular/core';
import { CurrencyPipe } from '@angular/common'; // Serve per formattare il prezzo in €
import { Product } from '../../../models/product.model'; // Importiamo il tipo generico

@Component({
  selector: 'app-product-card', // Rinominato per riflettere la sua natura generica
  standalone: true,
  imports: [CurrencyPipe], 
  templateUrl: './product-card.component.html',
  // styleUrls: ['./product-card.component.scss']
})
export class ProductCardComponent {
  
  // Ora richiediamo un 'Product' (che può essere ComicBook, TCG o ActionFigure)
  product = input.required<Product>();
  
  // L'evento in uscita trasporterà il nostro prodotto generico
  addToCart = output<Product>();

  // Funzione chiamata dal click sul bottone (es. "Aggiungi al Carrello")
  onAddToCart() {
    // Emettiamo il prodotto corrente leggendo il valore del Signal con le parentesi ()
    this.addToCart.emit(this.product());
  }
}