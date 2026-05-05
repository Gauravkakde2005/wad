import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { User } from '../user';
import { Router } from '@angular/router';
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  email ="";
  password ="";

  constructor(private service: User, private router: Router) {}

  login(){
    if(this.service.login(this.email, this.password)){
      alert('Login successful!');
      this.router.navigate(['/profile']);
    }else{
      alert('Invalid email or password!');
    }
  }
}