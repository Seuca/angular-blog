import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.component.html'
})
export class HomeComponent {
  posts = [
    {
      icon: '🚀',
      tag: 'Angular',
      title: 'Angular 21: Lo Nuevo que Debes Saber',
      excerpt: 'Exploramos todas las novedades de Angular 21, desde signals estables hasta las mejoras en rendimiento que cambian el juego.',
      date: 'Mar 5, 2025',
      readTime: '5 min'
    },
    {
      icon: '🎨',
      tag: 'CSS',
      title: 'Diseño Moderno con Bootstrap 5',
      excerpt: 'Técnicas avanzadas para crear interfaces hermosas y responsivas usando Bootstrap 5 y las últimas tendencias de diseño.',
      date: 'Feb 28, 2025',
      readTime: '7 min'
    },
    {
      icon: '⚡',
      tag: 'Performance',
      title: 'Optimización de Rendimiento en SPAs',
      excerpt: 'Guía completa para hacer que tu aplicación Angular cargue en menos de un segundo con lazy loading y estrategias de caché.',
      date: 'Feb 20, 2025',
      readTime: '9 min'
    }
  ];
}