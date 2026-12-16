import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { FirebaseError } from 'firebase/app';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-auth-page',
  imports: [ReactiveFormsModule],
  templateUrl: './auth-page.html',
  styleUrl: './auth-page.css',
})
export class AuthPage {
  mode: 'login' | 'register' = 'login';
  loading = false;
  error = '';

  readonly authForm = new FormGroup({
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email],
    }),
    password: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(6)],
    }),
  });

  constructor(
    readonly authService: AuthService,
    private readonly router: Router,
  ) {}

  setMode(mode: 'login' | 'register'): void {
    this.mode = mode;
    this.error = '';
  }

  async submit(): Promise<void> {
    if (this.authForm.invalid) {
      this.authForm.markAllAsTouched();
      return;
    }

    this.loading = true;
    this.error = '';
    const { email, password } = this.authForm.getRawValue();

    try {
      if (this.mode === 'register') {
        await this.authService.signUp(email, password);
      } else {
        await this.authService.signIn(email, password);
      }
      await this.router.navigate(['/crm']);
    } catch (error) {
      this.error = this.getErrorMessage(error);
    } finally {
      this.loading = false;
    }
  }

  private getErrorMessage(error: unknown): string {
    if (!this.authService.isConfigured) {
      return 'Užpildykite Firebase nustatymus faile src/environments/firebase.config.ts.';
    }

    const code = error instanceof FirebaseError ? error.code : '';
    const messages: Record<string, string> = {
      'auth/email-already-in-use': 'Šis el. pašto adresas jau užregistruotas.',
      'auth/invalid-email': 'Neteisingas el. pašto adresas.',
      'auth/invalid-credential': 'Neteisingas el. pašto adresas arba slaptažodis.',
      'auth/user-not-found': 'Vartotojas su tokiu el. paštu nerastas.',
      'auth/wrong-password': 'Neteisingas slaptažodis.',
      'auth/weak-password': 'Slaptažodis per silpnas. Naudokite bent 6 simbolius.',
      'auth/too-many-requests': 'Per daug bandymų. Pabandykite vėliau.',
      'auth/network-request-failed': 'Nepavyko prisijungti prie tinklo.',
    };
    return messages[code] ?? 'Nepavyko atlikti veiksmo. Patikrinkite duomenis ir bandykite dar kartą.';
  }
}
