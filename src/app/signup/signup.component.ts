import { Component } from '@angular/core';
import {
  FormControl,
  FormGroup,
  Validators,
  ReactiveFormsModule,
  AbstractControl,
  FormArray,
} from '@angular/forms';

function confirmPasswordMatch(control: AbstractControl) {
  const confirmPassword = control.get('confirmPassword');
  const password = control.get('password');
    if (confirmPassword?.value.length === 0 || confirmPassword?.value === password?.value) {
      return null;
  }

  return { doesNotMatchPassword: true };
}

@Component({
  selector: 'app-signup',
  standalone: true,
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.scss',
  imports: [ReactiveFormsModule],
})
export class SignupComponent {
  signupform = new FormGroup({
    email: new FormControl('', {
      validators: [Validators.email, Validators.required],
    }),
    passwords: new FormGroup({
      password: new FormControl('', {
        validators: [Validators.required, Validators.minLength(6)],
      }),
      confirmPassword: new FormControl('', {
      }),
    }, { validators: [confirmPasswordMatch] }),
    firstName: new FormControl('', {
      validators: [],
    }),
    lastName: new FormControl('', {
      validators: [],
    }),
    address: new FormGroup({
      street: new FormControl('', {
        validators: [],
      }),
      number: new FormControl('', {
        validators: [],
      }),
      postalCode: new FormControl('', {
        validators: [],
      }),
      city: new FormControl('', {
        validators: [],
      }),
    }),
    role: new FormControl('teacher', {
      validators: [],
    }),
    terms: new FormControl(false, {
      validators: [Validators.requiredTrue],
    }),
    checkBoxForm: new FormArray([
      new FormControl(false),
      new FormControl(false),
      new FormControl(false),
    ]),
  });

  onSubmit() {
    // this.signupform.markAllAsTouched();
    // this.signupform.markAllAsDirty();
    console.log(this.signupform);
    if (this.signupform.valid) {
      console.log(this.signupform.value);
    }
  }
}
