import { Component } from '@angular/core';
import { AuthService } from '../../../app/services/auth.service';
import { Router } from '@angular/router';
import { Login } from '../../../models/loginmodel';
import { FormsModule } from '@angular/forms';
import { Register } from '../../../models/registermodel';

@Component({
  selector: 'app-register-component',
  standalone:true,
  imports: [FormsModule],
  templateUrl: './register-component.html',
  styleUrl: './register-component.css',
})
export class RegisterComponent {
  registerdata: Register = {
    email: '',
    passwordhashed: '',
  };
  isloading:boolean = false;

  constructor(
    private authservice: AuthService,
    private router: Router,
  ) {}

  register() {
    this.isloading=true;
    this.authservice.register(this.registerdata).subscribe({
      next: () => {
        this.isloading=false;
        alert('Registration successful');
        this.router.navigate(['/login']);
      },
      error:() => alert('Registration failed')
    });
  }
}
