// src/app/features/pages/product-detail/components/action-figure-detail/action-figure-detail.component.ts
import { Component, input } from '@angular/core';
import { ActionFigure } from '../../../models/product.model'; 

@Component({
  selector: 'app-action-figure-detail',
  standalone: true,
  template: `
    <div class="specific-details">
      <h3>Dettagli Action Figure</h3>
      <ul>
        <li><strong>Produttore/Brand:</strong> {{ data().brand }}</li>
        <li><strong>Scala:</strong> {{ data().scale }}</li>
        <li><strong>Materiale:</strong> {{ data().material }}</li>
      </ul>
    </div>
  `
})
export class ActionFigureDetailComponent {
  data = input.required<ActionFigure>(); 
}