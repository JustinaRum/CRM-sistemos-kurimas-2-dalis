import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { of } from 'rxjs';
import { AuthService } from '../../services/auth.service';
import { AuthPage } from './auth-page';

describe('AuthPage', () => {
  let component: AuthPage;
  let fixture: ComponentFixture<AuthPage>;

  const authMock = {
    isConfigured: true,
    user$: of(null),
    signIn: vi.fn().mockResolvedValue(undefined),
    signUp: vi.fn().mockResolvedValue(undefined),
  };

  beforeEach(async () => {
    vi.clearAllMocks();
    await TestBed.configureTestingModule({
      imports: [AuthPage],
      providers: [
        provideRouter([]),
        { provide: AuthService, useValue: authMock },
      ],
    }).compileComponents();
    fixture = TestBed.createComponent(AuthPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should reject an invalid authentication form', async () => {
    await component.submit();
    expect(component.authForm.invalid).toBe(true);
    expect(authMock.signIn).not.toHaveBeenCalled();
  });

  it('should sign in with valid credentials', async () => {
    vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);
    component.authForm.setValue({ email: 'user@example.com', password: 'slaptazodis' });
    await component.submit();
    expect(authMock.signIn).toHaveBeenCalledWith('user@example.com', 'slaptazodis');
  });

  it('should register in registration mode', async () => {
    vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);
    component.setMode('register');
    component.authForm.setValue({ email: 'new@example.com', password: 'slaptazodis' });
    await component.submit();
    expect(authMock.signUp).toHaveBeenCalledWith('new@example.com', 'slaptazodis');
  });
});
