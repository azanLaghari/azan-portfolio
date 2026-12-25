import { Component } from '@angular/core';
import { Navbar } from './navbar/navbar';
import { Home } from './home/home';
import { About } from './about/about';
import { Projects } from './projects/projects';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Navbar, Home, About, Projects],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
