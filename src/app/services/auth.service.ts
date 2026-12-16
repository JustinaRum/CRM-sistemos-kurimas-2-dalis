import { Injectable } from '@angular/core';
import { initializeApp } from 'firebase/app';
import {
  Auth,
  browserLocalPersistence,
  createUserWithEmailAndPassword,
  getAuth,
  onAuthStateChanged,
  setPersistence,
  signInWithEmailAndPassword,
  signOut,
  User,
} from 'firebase/auth';
import { Observable, of, shareReplay } from 'rxjs';
import { FIREBASE_IS_CONFIGURED, firebaseConfig } from '../../environments/firebase.config';

@Injectable({ providedIn: 'root' })
export class AuthService {
  readonly isConfigured = FIREBASE_IS_CONFIGURED;
  readonly user$: Observable<User | null>;
  private readonly auth: Auth | null;

  constructor() {
    if (!this.isConfigured) {
      this.auth = null;
      this.user$ = of(null);
      return;
    }

    this.auth = getAuth(initializeApp(firebaseConfig));
    void setPersistence(this.auth, browserLocalPersistence);
    this.user$ = new Observable<User | null>((subscriber) =>
      onAuthStateChanged(
        this.auth!,
        (user) => subscriber.next(user),
        (error) => subscriber.error(error),
      ),
    ).pipe(shareReplay({ bufferSize: 1, refCount: true }));
  }

  async signUp(email: string, password: string): Promise<void> {
    await createUserWithEmailAndPassword(this.getAuth(), email, password);
  }

  async signIn(email: string, password: string): Promise<void> {
    await signInWithEmailAndPassword(this.getAuth(), email, password);
  }

  async signOut(): Promise<void> {
    await signOut(this.getAuth());
  }

  private getAuth(): Auth {
    if (!this.auth) {
      throw new Error('Firebase konfigūracija neužpildyta.');
    }
    return this.auth;
  }
}
