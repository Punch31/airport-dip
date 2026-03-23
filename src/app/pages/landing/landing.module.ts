import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { LandingPageRoutingModule } from './landing-routing.module';
import { LandingPage } from './landing.page';

@NgModule({
  imports: [
    CommonModule,
    IonicModule,
    LandingPageRoutingModule,
    LandingPage // LandingPage должен быть ТОЛЬКО ТУТ
  ],
  declarations: [] // ПРОВЕРЬ, ЧТОБЫ ТУТ БЫЛО ПУСТО (БЕЗ LandingPage)
})
export class LandingPageModule {}