// src/app/features/pages/product-detail/components/tcg-detail/tcg-detail.component.ts
import { Component, input } from '@angular/core';
import { TCG } from '../../../models/product.model';

@Component({
  selector: 'app-tcg-detail',
  standalone: true,
  template: `
    <div class="specific-details">
      <h3>Dettagli Carta</h3>
      <ul>
        <li><strong>Gioco:</strong> {{ data().game }}</li>
      </ul>
    </div>
  `
})
export class TcgDetailComponent {
  data = input.required<TCG>(); 
}