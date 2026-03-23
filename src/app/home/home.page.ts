import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class HomePage {
  categories = [
    { name: 'Flights', icon: 'airplane', active: true },
    { name: 'Hotels', icon: 'bed', active: false },
    { name: 'Transport', icon: 'car', active: false },
    { name: 'Events', icon: 'ticket', active: false }
  ];

  popularDestinations = [
    { city: 'Paris', country: 'France', price: 120, img: 'assets/paris.jpg' },
    { city: 'Rome', country: 'Italy', price: 95, img: 'assets/rome.jpg' }
  ];

  constructor() {}
}