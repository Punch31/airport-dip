import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { HomePage } from './home.page'; // Импорт компонента
import { HomePageRoutingModule } from './home-routing.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    HomePageRoutingModule,
    HomePage // ТЕПЕРЬ ОН ТУТ
  ],
  declarations: [] // ЗДЕСЬ ДОЛЖНО БЫТЬ ПУСТО
})
export class HomePageModule {}