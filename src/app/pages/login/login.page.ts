import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Auth, signInWithEmailAndPassword } from '@angular/fire/auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: false 
})
export class LoginPage implements OnInit {
  passwordType: string = 'password';
  passwordIcon: string = 'eye-outline';
  loginForm!: FormGroup;
  firebaseError = '';

  constructor(
    private fb: FormBuilder,
    private auth: Auth,
    private router: Router
  ) {}

  ngOnInit() {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  togglePassword() {
    if (this.passwordType === 'password') {
      this.passwordType = 'text';
      this.passwordIcon = 'eye-off-outline';
    } else {
      this.passwordType = 'password';
      this.passwordIcon = 'eye-outline';
    }
  }

  async login() {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    const { email, password } = this.loginForm.value;

    try {
      await signInWithEmailAndPassword(this.auth, email, password);
      console.log('Успішний вхід');
     
      this.router.navigate(['/dashboard']); 
    } catch (error: any) {
      this.handleFirebaseError(error.code);
    }
  }

  handleFirebaseError(code: string) {
    switch (code) {
      case 'auth/user-not-found':
        this.firebaseError = 'Користувача не знайдено';
        break;
      case 'auth/wrong-password':
        this.firebaseError = 'Невірний пароль';
        break;
      case 'auth/invalid-email':
        this.firebaseError = 'Некоректний email';
        break;
      default:
        this.firebaseError = 'Помилка входу';
    }
  }
}
