import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Student } from './pages/users/student/student';
import { Admin } from './pages/users/admin/admin';
import { Instructor } from './pages/users/instructor/instructor';
import { usersModel } from './Models/usersModel';

interface Users {
  email: string;
  password: string;
  type: string;
  username: string;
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
  username: string = '';
  usernameReg: string = '';
  emailReg: string = '';
  passwordReg: string = '';
  resultReg: any = '';
  messageReg: any = '';
  hasLogin: boolean = false;
  hasValidated: boolean = false;
  wantDashboard = false;
  wantProfile = false;
  newuserList: usersModel[] = [];
  userList: Users[] = [
    { email: 'chris@gmail.com', password: '123', type: 'admin',username:'chris'},
    { email: 'tian@gmail.com', password: '123', type: 'instructor',username:'tian'},
    { email: 'chan@gmail.com', password: '123', type: 'student', username:'chan'}
  ];
  wantPortfolio(){
    this.wantProfile = true;
    this.wantDashboard = false;
  }
  wantDashboards(){
    this.wantDashboard = true;
    this.wantProfile = false;
  }
  public Validate() {
    const login = this.userList.find(user => user.email === this.email && user.password === this.password && user.username === this.username);
    const is_registered = this.newuserList.find(user => user.email === this.email && user.password === this.password && user.username === this.username);
    if (login) {
      this.answer = 'Login success';
      this.role = login.type;
      this.username = login.username;
      this.email = login.email;
      this.hasLogin = true;
      this.wantDashboard = true;
      this.wantProfile = false;
    } 
    else if (is_registered) {
      this.answer = 'Login success';
      this.username = is_registered.username;
      this.email = is_registered.email;
      this.role = 'student';
      this.hasLogin = true;
    } 
    else {
      this.answer = 'Invalid login';
      this.role = '';
      this.hasLogin = false;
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

  validateRegister(){
    const existingUser = this.userList.find(user => user.email === this.emailReg);
    if(this.emailReg.length <= 0){
      this.messageReg = "Invalid Email";
    } else if(existingUser){
      this.messageReg = "Email already exists";
    } else {
      const newUser: Users = {
        email: this.emailReg,
        username: this.username,
        password: this.passwordReg,
        type: "student"
      };
      this.messageReg = "Successfully registered!";
      this.hasValidated = true;
      this.loadTableValues();
    }
  }
  loadTableValues(){
    const newUser: usersModel = {
      username: this.usernameReg,
      email: this.emailReg,
      password: this.passwordReg,
      type: "student"
    };

    this.newuserList.push(newUser);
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
