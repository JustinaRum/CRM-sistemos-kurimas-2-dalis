import { Routes } from '@angular/router';
import { authGuard, guestGuard } from './guards/auth.guard';
import { AuthPage } from './components/auth-page/auth-page';
import { CrmPage } from './components/crm-page/crm-page';

export const routes: Routes = [
  { path: 'login', component: AuthPage, canActivate: [guestGuard] },
  { path: 'crm', component: CrmPage, canActivate: [authGuard] },
  { path: '', pathMatch: 'full', redirectTo: 'crm' },
  { path: '**', redirectTo: 'crm' },
];
