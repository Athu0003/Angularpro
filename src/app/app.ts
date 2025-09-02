import { Component, signal } from '@angular/core';
import { RouterOutlet,RouterModule } from '@angular/router';
import { Inventory } from './AppComponent/inventory/inventory';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,RouterModule,Inventory],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('hoc-gadget-shop');
}


