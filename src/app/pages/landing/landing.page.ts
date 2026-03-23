import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-landing',
  templateUrl: './landing.page.html',
  styleUrls: ['./landing.page.scss'],
  standalone: true,
  imports: [
    CommonModule, 
    IonicModule, 
    RouterModule // 2. И добавь его сюда
  ]
})
export class LandingPage implements OnInit {

  constructor(private router: Router) { }

  ngOnInit() {}

  nextStep() {
    console.log('Кнопка нажата!');
    this.router.navigate(['/login']); 
  }
}