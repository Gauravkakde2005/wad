import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { User } from '../user';
import { Router } from '@angular/router';
@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [FormsModule, CommonModule ],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile {

  user: any;
  constructor(private service: User, private router: Router) {
    this.user = this.service.getUser();
  }
}