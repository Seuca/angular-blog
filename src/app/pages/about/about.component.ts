import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  templateUrl: './about.component.html'
})
export class AboutComponent {
  stats = [
    { number: '150+', label: 'Artículos publicados' },
    { number: '12K', label: 'Lectores mensuales' },
    { number: '5', label: 'Años escribiendo' },
    { number: '98%', label: 'Satisfacción' }
  ];
}