import { Component, signal, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormBuilder, FormsModule, Validators, ReactiveFormsModule, FormControl } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Observable, debounceTime, map, startWith, combineLatest } from 'rxjs';

import { Student } from './pages/users/student/student';
import { Admin } from './pages/users/admin/admin';
import { Instructor } from './pages/users/instructor/instructor';

import { usersModel } from './Models/usersModel';
import { User } from './pages-service/user/user';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, FormsModule, Student, Instructor, Admin, CommonModule, ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {

  protected readonly title = signal('login');

  wantRegister = false;
  wantLogin = true;
  hasLogin = false;
  hasValidated = false;
  submitted = false;
  wantProfile = false;
  wantDashboard = false;
  role = '';
  username = '';
  email = '';
  answer = '';
  messageReg = '';
  submittedForm = false;

  searchControl = new FormControl('');
  filteredUsers$!: Observable<any[]>;

  private fb = inject(FormBuilder);
  private userService = inject(User);

  loginForm = this.fb.group({
    username: ['', Validators.required],
    password: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
  });

  registerForm = this.fb.group({
    usernameReg: ['', Validators.required],
    emailReg: ['', [Validators.required, Validators.email]],
    passwordReg: ['', [Validators.required, Validators.minLength(3)]],
  });

  editingUser: usersModel | null = null;
  editForm = this.fb.group({
    username: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(3)]],
  });

  ngOnInit() {
    const search$ = this.searchControl.valueChanges.pipe(
      startWith(''),
      debounceTime(300),
      map(term => (term ?? '').toLowerCase())
    );

    this.filteredUsers$ = combineLatest([
      this.userService.users$,
      search$
    ]).pipe(
      map(([users, term]) =>
        users.filter(user =>
          user.email.toLowerCase().includes(term) ||
          user.username.toLowerCase().includes(term) ||
          user.type.toLowerCase().includes(term)
        )
      )
    );
  }

  Validate() {
    this.submittedForm = true;
    this.submitted = true;
    if (this.loginForm.invalid) return;
    const { email, username, password } = this.loginForm.value;
    const login = this.userService.login(
      email!.trim().toLowerCase(),
      username!.trim().toLowerCase(),
      password!
    );
    if (login) {
      this.answer = "Login success";
      this.role = login.type;
      this.username = login.username;
      this.email = login.email;
      this.hasLogin = true;
      this.wantDashboard = true;
    } else {
      this.answer = "Invalid Credentials";
      this.wantDashboard = false;
    }
  }

  register() {
    this.wantLogin = false;
    this.wantRegister = true;
  }

  login() {
    this.wantLogin = true;
    this.wantRegister = false;
  }
  wantPortfolio(){
    this.wantProfile = true;
    this.wantDashboard = false;
  }
  wantDashboards(){
    this.wantProfile = false;
    this.wantDashboard = true;
  }
  // ✅ FIXED (no private access)
  validateRegister() {
    this.submitted = true;

    if (this.registerForm.invalid) {
      this.messageReg = "Please fix form errors before registering";
      return;
    }

    const username = this.registerForm.value.usernameReg!.trim().toLowerCase();
    const email = this.registerForm.value.emailReg!.trim().toLowerCase();
    const password = this.registerForm.value.passwordReg!;

    const findUser = this.userService.findUserByEmail(email);

    if (findUser) {
      this.messageReg = "User already registered!";
      return;
    }

    this.userService.addUser({
      username,
      email,
      password,
      type: 'student'
    });

    this.messageReg = "Successfully registered!";
    this.hasValidated = true;
    this.registerForm.reset();
    this.submitted = false;
  }

  editUser(user: usersModel) {
    this.editingUser = user;
    this.editForm.patchValue({
      username: user.username,
      email: user.email,
      password: user.password
    });
  }

  updateUser() {
    if (!this.editingUser || this.editForm.invalid) return;

    const updated = {
      username: this.editForm.value.username!.trim(),
      email: this.editForm.value.email!.trim().toLowerCase(),
      password: this.editForm.value.password!,
      type: this.editingUser.type
    };

    this.userService.updateUser(this.editingUser.email, updated);

    this.editingUser = null;
    this.editForm.reset();
  }

  deleteUser(user: usersModel) {
    const confirmDelete = confirm("Are you sure?");
    if (!confirmDelete) return;

    this.userService.deleteUserByEmail(user.email);
  }

  logout() {
    this.wantLogin = true;
    this.wantRegister = false;
    this.hasLogin = false;
    this.role = '';
    this.answer = '';
    this.loginForm.reset();
    this.submitted = false;
    this.messageReg = '';
    this.hasValidated = false;
  }
}