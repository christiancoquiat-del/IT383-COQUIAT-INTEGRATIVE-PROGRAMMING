import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-root',
  standalone: true,                 
  imports: [RouterOutlet, FormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']       
})
export class App {
  protected readonly title = signal('login');
  email: string = '';
  password: string = '';
  isLoggedIn = false;
  answer: string = '';
  public Validate() {
    const emailIn = "chris@gmail.com";
    const passwordIn = "chris";
    if (!this.email && !this.password) {
      this.answer = "Empty email and password";
      this.isLoggedIn = false;
    } else if (!this.email) {
      this.answer = "Empty email";
      this.isLoggedIn = false;
    } else if (!this.password) {
      this.answer = "Empty password";
      this.isLoggedIn = false;
    } else if (this.email === emailIn && this.password === passwordIn) {
      this.answer = "Logged in successfully";
      this.isLoggedIn = true;
    } else {
      this.answer = "Invalid credentials";
      this.isLoggedIn = false;
    }
  }
}
