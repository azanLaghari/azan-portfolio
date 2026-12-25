import { Component } from '@angular/core';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  isDark = true;

  toggleTheme() {
    this.isDark = !this.isDark;
    document.body.classList.toggle('light', !this.isDark);
  }
}
