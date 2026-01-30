import { Component, OnInit, signal } from '@angular/core';
import { AuthService } from '../../app/services/auth.service';

@Component({
  selector: 'app-nav-bar-component',
  imports: [],
  templateUrl: './nav-bar-component.html',
  styleUrl: './nav-bar-component.css',
})
export class NavBarComponent implements OnInit {
  role:string|null=''
  
  constructor(private authservice:AuthService){

  }
  ngOnInit(): void {
    this.setTitle()
  }
  setTitle(){
    this.role =this.authservice.getUserRole(); 
  }

  
}
