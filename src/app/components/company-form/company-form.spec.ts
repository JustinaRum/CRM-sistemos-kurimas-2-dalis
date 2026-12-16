import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CompanyForm } from './company-form';

describe('CompanyForm', () => {
  let component: CompanyForm;
  let fixture: ComponentFixture<CompanyForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [CompanyForm] }).compileComponents();
    fixture = TestBed.createComponent(CompanyForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should reject an invalid company form', () => {
    component.register();
    expect(component.companyForm.invalid).toBe(true);
    expect(component.submitted).toBe(false);
  });

  it('should accept valid data and log it', () => {
    const consoleSpy = vi.spyOn(console, 'log').mockImplementation(() => undefined);
    component.companyForm.patchValue({
      companyName: 'Testų įmonė',
      companyCode: '123456789',
      vatCode: 'LT123456789',
      email: 'info@testai.lt',
      phone: '+37065312345',
    });
    component.contacts.at(0).patchValue({ firstName: 'Jonas', lastName: 'Jonaitis' });

    component.register();
    expect(component.companyForm.valid).toBe(true);
    expect(component.submitted).toBe(true);
    expect(consoleSpy).toHaveBeenCalled();
  });

  it('should add and remove contacts', () => {
    component.addContact();
    expect(component.contacts.length).toBe(2);
    component.removeContact(1);
    expect(component.contacts.length).toBe(1);
  });
});
