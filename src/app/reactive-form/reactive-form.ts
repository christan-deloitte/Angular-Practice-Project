import { Component } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

@Component({
  selector: 'app-reactive-form',
  imports: [ReactiveFormsModule],
  templateUrl: './reactive-form.html',
  styleUrl: './reactive-form.css',
})
export class ReactiveForm {
  userForm: FormGroup;
  constructor(private fb: FormBuilder) {
    this.userForm = this.fb.nonNullable.group({
      firstName: new FormControl('', [Validators.required, Validators.minLength(3)]),
      lastName: new FormControl('', [Validators.required, Validators.minLength(3)]),
      email: new FormControl('', [Validators.required, Validators.email]),
      phone: new FormControl('', [
        Validators.required,
        Validators.minLength(10),
        Validators.pattern('[0-9]*'),
      ]),
    });
  }
  onSubmit() {
    alert('Form Submitted Successfully!!\n' + JSON.stringify(this.userForm.value));
    console.log(this.userForm);
  }
  handleReset() {
    this.userForm.reset();
  }
}
