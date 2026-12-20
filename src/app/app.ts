import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavigationBar } from './site/navigation-bar/navigation-bar';
import { Menu } from './site/menu/menu';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavigationBar, Menu],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  title = 'boutique';
}
