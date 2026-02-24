// src/app/features/pages/product-detail/components/comic-book-detail/comic-book-detail.component.ts
import { Component, input } from '@angular/core';
import { ComicBook } from '../../../models/product.model'; // Importiamo il modello specifico del fumetto
@Component({
  selector: 'app-comic-book-detail',
  standalone: true,
  template: `
    <div class="specific-details">
      <h3>Dettagli Fumetto</h3>
      <ul>
        <li><strong>Autore/Sceneggiatore:</strong> {{ data().author }}</li>
        <li><strong>Editore:</strong> {{ data().publisher }}</li>
        <li><strong>Numero Pagine:</strong> {{ data().page }}</li>
        <li><strong>Formato:</strong> {{ data().size }}</li>
        <li><strong>Colorazione:</strong> {{ data().colors }}</li>
      </ul>
    </div>
  `
})
export class ComicBookDetailComponent {
  data = input.required<ComicBook>(); 
}