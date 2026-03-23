import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { LoginPageRoutingModule } from './login-routing.module';
import { LoginPage } from './login.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    LoginPageRoutingModule,
    LoginPage // Импортируем сам компонент, так как он standalone
  ],
  declarations: [] // Здесь должно быть пусто
})
export class LoginPageModule {} // УБЕДИСЬ, ЧТО ЗДЕСЬ СТОИТ LoginPageModule