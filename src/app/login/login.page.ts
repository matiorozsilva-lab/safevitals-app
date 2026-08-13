import { Component } from '@angular/core';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
})
export class LoginPage {
  isLogin: boolean = true; // Inicialmente se muestra la vista de inicio de sesión

  constructor() {}

  toggle() {
    this.isLogin = !this.isLogin; // Alternar entre inicio de sesión y registro
  }
}
