import { Component, signal } from '@angular/core';
import { Home } from './home/home';

@Component({
  imports: [Home],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('my-first-angular-app');
  city = 'Mexico'
}
