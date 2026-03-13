import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent],
  template: `
    <app-navbar></app-navbar>
    <main>
      <router-outlet></router-outlet>
    </main>
    <footer class="footer-custom mt-5">
      <div class="container text-center">
        <p>© 2025 <strong style="color: white;">Mi</strong><span style="color: var(--color-accent);">Blog</span> — Hecho con Angular 21 & Bootstrap</p>
        <p class="mt-1">
          <a href="#">Privacy</a> · <a href="#">Terms</a> · <a href="#">RSS</a>
        </p>
      </div>
    </footer>
  `
})
export class AppComponent {}