import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Student } from './pages/users/student/student';
import { Admin } from './pages/users/admin/admin';
import { Instructor } from './pages/users/instructor/instructor';

interface Users {
  email: string;
  password: string;
  type: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, FormsModule, Student, Instructor, Admin, CommonModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  protected readonly title = signal('login');
  wantRegister: boolean = false;
  wantLogin: boolean = true;
  email: string = '';
  password: string = '';
  answer: string = '';
  role: string = '';
  usernameReg: string = '';
  emailReg: string = '';
  passwordReg: string = '';
  resultReg: any = '';
  wantProfile = false;
  messageReg: any = '';
  wantDashboard = false;
  hasLogin: boolean = false;

  userList: Users[] = [
    { email: 'chris@gmail.com', password: '123', type: 'admin' },
    { email: 'tian@gmail.com', password: '123', type: 'instructor' },
    { email: 'chan@gmail.com', password: '123', type: 'student' }
  ];

  public Validate() {
    const login = this.userList.find(user => user.email === this.email && user.password === this.password);
    console.log(login);
    console.log(this.email);
    if (login) {
      this.answer = 'Login success';
      this.role = login.type;
      this.hasLogin = true;
      this.wantDashboard = true;
      
    } else {
      this.answer = 'Invalid login';
      this.role = 'Unknown user.';
      this.hasLogin = false;
      this.wantLogin = true;
    }
  }
  register(){
    this.wantLogin = false;
    this.wantRegister = true;
  }

  login(){
    this.wantLogin = true;
    this.wantRegister = false;
  }

  wantPortfolio(){
    this.wantProfile = true;
    this.wantDashboard = false;
  }

  validateRegister(){
    const existingUser = this.userList.find(
      user => user.email === this.emailReg
    );
    if(existingUser){
      this.messageReg = "Email already exists";
    } else {
      const newUser: Users = {
        email: this.emailReg,
        password: this.passwordReg,
        type: "student"
      };
      this.userList.push(newUser);
      this.messageReg = "Successfully registered!";
    }
  }
  wantDashboards(){
    this.wantDashboard = true;
    this.wantProfile = false;
  }
  logout(){
    this.wantLogin = true;
    this.wantRegister = false;
    this.hasLogin = false;
    this.role = '';
    this.email = '';
    this.password = '';
    this.answer = '';
  }
}
