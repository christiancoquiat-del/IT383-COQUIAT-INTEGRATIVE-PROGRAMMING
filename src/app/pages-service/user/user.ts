import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { usersModel } from '../../Models/usersModel';

/* =========================
   1. INTERFACE (Abstraction)
========================= */
export interface IUser {
  email: string;
  username: string;
  password: string;
  type: string;

  matchesEmail(email: string): boolean;
}

/* =========================
   2. BASE CLASS (Encapsulation)
========================= */
export class BaseUser implements IUser {
  constructor(
    public email: string,
    public username: string,
    public password: string,
    public type: string
  ) {}

  matchesEmail(email: string): boolean {
    return this.email.trim().toLowerCase() === email.trim().toLowerCase();
  }
}

/* =========================
   3. INHERITANCE + POLYMORPHISM
========================= */
export class StudentUser extends BaseUser {
  override matchesEmail(email: string): boolean {
    return super.matchesEmail(email);
  }
}

export class AdminUser extends BaseUser {
  override matchesEmail(email: string): boolean {
    return super.matchesEmail(email);
  }
}

export class InstructorUser extends BaseUser {
  override matchesEmail(email: string): boolean {
    return super.matchesEmail(email);
  }
}

/* =========================
   4. SERVICE
========================= */
@Injectable({
  providedIn: 'root'
})
export class User {

  private usersSubject = new BehaviorSubject<BaseUser[]>([
    new AdminUser('chris@gmail.com', 'chris', '123', 'admin'),
    new InstructorUser('tian@gmail.com', 'tian', '123', 'instructor'),
    new StudentUser('chan@gmail.com', 'chan', '123', 'student')
  ]);

  users$: Observable<BaseUser[]> = this.usersSubject.asObservable();

  // 🔒 Encapsulation
  private get users(): BaseUser[] {
    return this.usersSubject.value;
  }

  // 🏭 Factory (Abstraction)
  private createUser(user: usersModel): BaseUser {
    switch (user.type) {
      case 'admin':
        return new AdminUser(user.email, user.username, user.password, user.type);
      case 'instructor':
        return new InstructorUser(user.email, user.username, user.password, user.type);
      default:
        return new StudentUser(user.email, user.username, user.password, user.type);
    }
  }

  // ➕ ADD
  addUser(user: usersModel) {
    const newUser = this.createUser(user);
    this.usersSubject.next([...this.users, newUser]);
  }

  // 🔍 FIND (Polymorphism)
  findUserByEmail(email: string): BaseUser | undefined {
    return this.users.find(user => user.matchesEmail(email));
  }

  // 🔐 LOGIN
  login(email: string, password: string, username: string) {
    return this.users.find(user =>
      user.matchesEmail(email) &&
      user.password === password &&
      user.username === username
    );
  }

  // ✏️ UPDATE
  updateUser(oldEmail: string, updatedUser: usersModel) {
    const updated = this.createUser(updatedUser);

    const users = this.users.map(user =>
      user.matchesEmail(oldEmail) ? updated : user
    );

    this.usersSubject.next(users);
  }

  // ❌ DELETE
  deleteUserByEmail(email: string) {
    const users = this.users.filter(user => !user.matchesEmail(email));
    this.usersSubject.next(users);
  }

  // 🔍 FILTER (used by search)
  getFilteredUsers(term: string): BaseUser[] {
    return this.users.filter(user =>
      user.email.toLowerCase().includes(term) ||
      user.username.toLowerCase().includes(term) ||
      user.type.toLowerCase().includes(term)
    );
  }
}