// models/product.model.ts

// 1. Definiamo i tipi esatti di categorie consentite
export type ProductCategory = 'ComicBook' | 'TCG' | 'ActionFigure';

// 2. L'interfaccia Base: le cose che TUTTI i prodotti hanno
export interface BaseProduct {
  id: string;
  title: string;
  description: string;
  price: number;
  cover: string;
  category: ProductCategory; // Cruciale per il nostro @switch
}

// 3. I modelli specifici che estendono la base
export interface ComicBook extends BaseProduct {
  category: 'ComicBook'; // Forziamo il valore
  author: string;
  page: number;
  publisher: string;
  size: string; // es. '13x18 cm'
  colors: string; // a colori o bianco e nero
}

export interface TCG extends BaseProduct {
  category: 'TCG';
  game: string; // es. 'Pokémon', 'Magic', 'Yu-Gi-Oh!'
}

export interface ActionFigure extends BaseProduct {
  category: 'ActionFigure';
  brand: string; // es. 'Hasbro', 'Bandai'
  scale: string; // es. '1/12', '1/6'
  material: string;
}

// 4. Un tipo Unione per comodità
// Useremo 'Product' nel Service e nel Container quando non sappiamo ancora
// di che tipo specifico di prodotto stiamo parlando.
export type Product = ComicBook | TCG | ActionFigure;