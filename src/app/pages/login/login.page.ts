// import { Component, OnInit } from '@angular/core';
// import { FormBuilder, FormGroup, Validators } from '@angular/forms';
// import { Auth, signInWithEmailAndPassword } from '@angular/fire/auth';
// import { Router } from '@angular/router';

// @Component({
//   selector: 'app-login',
//   templateUrl: './login.page.html',
//   styleUrls: ['./login.page.scss'],
//   standalone: false 
// })
// export class LoginPage implements OnInit {
//   passwordType: string = 'password';
//   passwordIcon: string = 'eye-outline';
//   loginForm!: FormGroup;
//   firebaseError = '';

//   constructor(
//     private fb: FormBuilder,
//     private auth: Auth,
//     private router: Router
//   ) {}

//   ngOnInit() {
//     this.loginForm = this.fb.group({
//       email: ['', [Validators.required, Validators.email]],
//       password: ['', [Validators.required, Validators.minLength(6)]],
//     });
//   }

//   togglePassword() {
//     if (this.passwordType === 'password') {
//       this.passwordType = 'text';
//       this.passwordIcon = 'eye-off-outline';
//     } else {
//       this.passwordType = 'password';
//       this.passwordIcon = 'eye-outline';
//     }
//   }

//   async login() {
//     if (this.loginForm.invalid) {
//       this.loginForm.markAllAsTouched();
//       return;
//     }

//     const { email, password } = this.loginForm.value;

//     try {
//       await signInWithEmailAndPassword(this.auth, email, password);
//       console.log('Успішний вхід');
     
//       this.router.navigate(['/dashboard']); 
//     } catch (error: any) {
//       this.handleFirebaseError(error.code);
//     }
//   }

//   handleFirebaseError(code: string) {
//     switch (code) {
//       case 'auth/user-not-found':
//         this.firebaseError = 'Користувача не знайдено';
//         break;
//       case 'auth/wrong-password':
//         this.firebaseError = 'Невірний пароль';
//         break;
//       case 'auth/invalid-email':
//         this.firebaseError = 'Некоректний email';
//         break;
//       default:
//         this.firebaseError = 'Помилка входу';
//     }
//   }
// }
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router'; // Нужно для routerLink

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  // Добавляем RouterModule в imports, чтобы работали ссылки [routerLink]
  imports: [IonicModule, CommonModule, FormsModule, RouterModule] 
})
export class LoginPage implements OnInit {

  // Переменные для скрытия/показа пароля (исправляют первые 2 ошибки)
  passwordType: string = 'password';
  passwordIcon: string = 'eye-off';

  constructor() { }

  ngOnInit() { }

  // Функция для переключения видимости пароля (исправляет 3-ю ошибку)
  togglePassword() {
    if (this.passwordType === 'password') {
      this.passwordType = 'text';
      this.passwordIcon = 'eye';
    } else {
      this.passwordType = 'password';
      this.passwordIcon = 'eye-off';
    }
  }

  // Метод для логики входа (если у тебя есть кнопка Login с (click))
  login() {
    console.log('Попытка входа...');
  }
}