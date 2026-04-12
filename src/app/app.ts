import { Component, signal, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormBuilder, FormsModule, Validators, ReactiveFormsModule} from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Student } from './pages/users/student/student';
import { Admin } from './pages/users/admin/admin';
import { Instructor } from './pages/users/instructor/instructor';
import { usersModel } from './Models/usersModel';

// interface Users {
//   email: string;
//   password: string;
//   type: string;
//   username: string;
// }

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, FormsModule, Student, Instructor, Admin, CommonModule, ReactiveFormsModule],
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
  wantProfile = false;
  wantDashboard = false;
  submitted = false;
  userList: usersModel[] = [
    { email: 'chris@gmail.com', password: '123', type: 'admin',username:'chris'},
    { email: 'tian@gmail.com', password: '123', type: 'instructor',username:'tian'},
    { email: 'chan@gmail.com', password: '123', type: 'student', username:'chan'}
  ];
  private fb = inject(FormBuilder);
  public loginForm = this.fb.group({ 
    username: ['', Validators.required], 
    password: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(10)]], 
    email: ['', [Validators.required, Validators.email]],
  });
  public registerForm = this.fb.group({
    usernameReg: ['', Validators.required],
    emailReg: ['', [Validators.required, Validators.email]],
    passwordReg: ['', [Validators.required, Validators.minLength(3)]],
  });
  wantPortfolio(){
    this.wantProfile = true;
    this.wantDashboard = false;
  }
  wantDashboards(){
    this.wantDashboard = true;
    this.wantProfile = false;
  }
  public Validate() {
    this.submitted = true;
    console.log(this.userList);
    if (this.loginForm.errors) return;
    const email = this.loginForm.get("email")?.value ?? '';
    const username = this.loginForm.get("username")?.value ?? '';
    const password = this.loginForm.get("password")?.value ?? '';
    const login = this.userList.find(user =>
      user.email === email &&
      user.password === password &&
      user.username === username
    );
    if (login) {
      this.answer = "Login success";
      this.role = login.type;
      this.username = login.username;
      this.email = login.email;
      this.hasLogin = true;
      this.wantDashboard = true;
    } else {
      this.answer = "Invalid login";
    }
  }
  // public Validate() {
  //   console.log(this.loginForm.get("username")?.value);
  //   console.log(this.loginForm.get("email")?.value);

  //   // const login = this.userList.find(user => user.email === this.email && user.password === this.password && user.username === this.username);
  //   // const is_registered = this.newuserList.find(user => user.email === this.email && user.password === this.password && user.username === this.username);
  //   // if (login) {
  //   //   this.answer = 'Login success';
  //   //   this.role = login.type;
  //   //   this.username = login.username;
  //   //   this.email = login.email;
  //   //   this.hasLogin = true;
  //   // } 
  //   // else if (is_registered) {
  //   //   this.answer = 'Login success';
  //   //   this.username = is_registered.username;
  //   //   this.email = is_registered.email;
  //   //   this.role = 'student';
  //   //   this.hasLogin = true;
  //   // } 
  //   // else {
  //   //   this.answer = 'Invalid login';
  //   //   this.role = '';
  //   //   this.hasLogin = false;
  //   // }
  // }
  register(){
    this.wantLogin = false;
    this.wantRegister = true;
  }

  login(){
    this.wantLogin = true;
    this.wantRegister = false;
  }
  
  validateRegister(){
    const usernameReg = this.registerForm.get('usernameReg')?.value;
    const emailReg = this.registerForm.get('emailReg')?.value;
    const passwordReg = this.registerForm.get('passwordReg')?.value;

    const existingUser = this.userList.find(user => user.email === emailReg);

    if(!emailReg){
      this.messageReg = "Invalid Email";
    } else if(existingUser){
      this.messageReg = "Email already exists";
    } else {
      this.usernameReg = usernameReg!;
      this.emailReg = emailReg!;
      this.passwordReg = passwordReg!;
      this.loadTableValues();
      this.messageReg = "Successfully registered!";
      this.hasValidated = true;
    }
  }
  loadTableValues(){
    const newUser: usersModel = {
      username: this.usernameReg,
      email: this.emailReg,
      password: this.passwordReg,
      type: "student"
    };
    this.userList.push(newUser);
  }
  logout(){
    this.wantLogin = true;
    this.wantRegister = false;
    this.hasLogin = false;
    this.role = '';
    this.email = '';
    this.password = '';
    this.answer = '';
    this.loginForm.reset();
  }
}
