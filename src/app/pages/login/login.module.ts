import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { LoginPageRoutingModule } from './login-routing.module';
import { LoginPage } from './login.page';

@NgModule({
  declarations: [
    LoginPage // ⚠️ standalone: false, тому можна декларувати
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule, // для FormBuilder і реактивних форм
    IonicModule,
    LoginPageRoutingModule
  ]
})
export class LoginPageModule {}
