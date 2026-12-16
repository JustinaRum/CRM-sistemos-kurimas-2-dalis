import { Component } from '@angular/core';
import { FormArray, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

type ContactForm = FormGroup<{
  firstName: FormControl<string>;
  lastName: FormControl<string>;
  position: FormControl<string>;
  phone: FormControl<string>;
}>;

@Component({
  selector: 'app-company-form',
  imports: [ReactiveFormsModule],
  templateUrl: './company-form.html',
  styleUrl: './company-form.css',
})
export class CompanyForm {
  submitted = false;

  readonly companyForm = new FormGroup({
    companyName: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(2), Validators.maxLength(30)],
    }),
    companyCode: new FormControl('', {
      nonNullable: true,
      validators: [Validators.pattern(/^\d*$/)],
    }),
    vatCode: new FormControl('', {
      nonNullable: true,
      validators: [Validators.pattern(/^(?:\d+|LT\d+)?$/i)],
    }),
    address: new FormControl('', { nonNullable: true }),
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email],
    }),
    phone: new FormControl('', {
      nonNullable: true,
      validators: [Validators.pattern(/^\+\d{9,11}$/)],
    }),
    contacts: new FormArray<ContactForm>([this.createContact()]),
  });

  get contacts(): FormArray<ContactForm> {
    return this.companyForm.controls.contacts;
  }

  addContact(): void {
    this.contacts.push(this.createContact());
  }

  removeContact(index: number): void {
    if (this.contacts.length > 1) {
      this.contacts.removeAt(index);
    }
  }

  register(): void {
    this.submitted = false;

    if (this.companyForm.invalid) {
      this.companyForm.markAllAsTouched();
      return;
    }

    console.log('Užregistruotos įmonės duomenys:', this.companyForm.getRawValue());
    this.submitted = true;
  }

  isInvalid(controlName: 'companyName' | 'companyCode' | 'vatCode' | 'email' | 'phone'): boolean {
    const control = this.companyForm.controls[controlName];
    return control.invalid && control.touched;
  }

  private createContact(): ContactForm {
    return new FormGroup({
      firstName: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required, Validators.minLength(2), Validators.maxLength(30)],
      }),
      lastName: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required, Validators.minLength(2), Validators.maxLength(30)],
      }),
      position: new FormControl('', {
        nonNullable: true,
        validators: [Validators.maxLength(50)],
      }),
      phone: new FormControl('', {
        nonNullable: true,
        validators: [Validators.pattern(/^\+\d{9,11}$/)],
      }),
    });
  }
}
