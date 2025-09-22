import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor() { }
  private currentUserSource = new BehaviorSubject<boolean>(false);
  currentUser$ = this.currentUserSource.asObservable();

  login(): void {
    this.currentUserSource.next(true);
  }

  logout(): void {
    this.currentUserSource.next(false);
  }

  isAuthenticated(): Observable<boolean> {
    return this.currentUser$;
  }
}

