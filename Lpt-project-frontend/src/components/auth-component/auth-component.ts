import { Component, inject } from '@angular/core';
import { Router, NavigationEnd, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-auth-component',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './auth-component.html',
  styleUrls: ['./auth-component.css'],
})
export class AuthComponent {
  private router = inject(Router);

  currentAuth: 'login' | 'register' = 'login';

  constructor() {
    this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe((event: NavigationEnd) => {
        if (event.url.includes('register')) {
          this.currentAuth = 'register';
        } else {
          this.currentAuth = 'login';
        }
      });
  }
  onSignUpClick() {
    this.router.navigate(['/register']);
  }
  onSignInClick() {
    this.router.navigate(['/login']);
  }
}
