import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { About } from "./about/about";
import { Navbar } from "./navbar/navbar";
import { Footer } from "./footer/footer";
import { Contact } from './contact/contact';
import { Portfolio } from './portfolio/portfolio';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Footer, About , Contact , Portfolio],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('assiment1');
}
