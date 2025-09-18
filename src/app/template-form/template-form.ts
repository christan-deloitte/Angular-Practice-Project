import { Component } from '@angular/core';
import { User } from './user';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-template-form',
  imports: [CommonModule, FormsModule],
  templateUrl: './template-form.html',
  styleUrl: './template-form.css',
  standalone: true,
})
export class TemplateForm {
  user: User = {
    FirstName: '',
    LastName: '',
    Email: '',
    Mobile: '',
  };
  onSubmit(form: NgForm) {
    this.user = form.value;
    console.log(form);
    if (!form.valid) alert('form is not valid');
    else {
      alert(JSON.stringify(this.user));
      form.resetForm();
    }
  }

  handleReset(form: NgForm) {
    form.resetForm();
  }
}
