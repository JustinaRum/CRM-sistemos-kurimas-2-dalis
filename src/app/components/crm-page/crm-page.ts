import { AsyncPipe } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CompanyForm } from '../company-form/company-form';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-crm-page',
  imports: [CompanyForm, AsyncPipe],
  templateUrl: './crm-page.html',
  styleUrl: './crm-page.css',
})
export class CrmPage {
  signingOut = false;

  constructor(
    readonly authService: AuthService,
    private readonly router: Router,
  ) {}

  async signOut(): Promise<void> {
    this.signingOut = true;
    try {
      await this.authService.signOut();
      await this.router.navigate(['/login']);
    } finally {
      this.signingOut = false;
    }
  }
}
