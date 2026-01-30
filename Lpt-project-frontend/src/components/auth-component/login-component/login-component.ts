import { Component } from '@angular/core';
import { Login } from '../../../models/loginmodel';
import { AuthService } from '../../../app/services/auth.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login-component',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login-component.html',
  styleUrl: './login-component.css',
})
export class LoginComponent {
  loginData: Login = {
    email: '',
    passwordhashed: '',
  };
  logout() {
    this.authservice.logout();
    this.router.navigate(['/login']);
  }
  constructor(
    private authservice: AuthService,
    private router: Router,
  ) {}

  login() {
    console.log(this.loginData);

    this.authservice.login(this.loginData).subscribe((res) => {
      console.log(res.accessToken);

      this.authservice.saveToken(res.accessToken);
      this.authservice.saveRefreshToken(res.refreshToken);

      const role = this.authservice.getUserRole();

      if (role === 'Admin') {
        console.log('Navigating to admin');
        this.router.navigate(['/admin']);
      } else {
        console.log('Navigating to user');

        this.router.navigate(['/dashboard']);
      }
    });
  }
}
