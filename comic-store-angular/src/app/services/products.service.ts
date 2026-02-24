// services/products.service.ts
import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { Product } from '../models/product.model';
import { DUMMY_PRODUCTS } from '../models/mock-products';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {

  constructor() { }

  /**
   * Recupera tutto il catalogo prodotti
   */
  getLatestReleases(): Observable<Product[]> {
    return of(DUMMY_PRODUCTS).pipe(
      delay(800) 
    );
  }

  /**
   * Recupera un singolo prodotto tramite il suo ID.
   * Il tipo di ritorno è Product (che può essere Fumetto, Carta o ActionFigure) oppure undefined
   */
  getProductById(id: string): Observable<Product | undefined> {
    const product = DUMMY_PRODUCTS.find(p => p.id === id);
    return of(product).pipe(
      delay(500)
    );
  }

  /**
   * Cerca in tutto il catalogo
   */
  searchProducts(query: string): Observable<Product[]> {
    const risultati = DUMMY_PRODUCTS.filter(p => 
      p.title.toLowerCase().includes(query.toLowerCase())
    );
    return of(risultati).pipe(
      delay(500)
    );
  }
  
  /**
   * NOVITÀ: Filtra per specifica categoria
   */
  getProductsByCategory(category: string): Observable<Product[]> {
    const risultati = DUMMY_PRODUCTS.filter(p => p.category === category);
    return of(risultati).pipe(
      delay(500)
    );
  }
}