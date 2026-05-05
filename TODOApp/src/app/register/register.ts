import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { User } from '../user';
@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  user = { name: '', email: '', password: '' };

  constructor(private service: User, private router: Router) {}

  register() {
    this.service.register(this.user);
    alert('Registration successful!');
    this.router.navigate(['/login']);
  }
}