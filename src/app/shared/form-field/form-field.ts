import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { Component, input } from '@angular/core';

@Component({
  selector: 'app-form-field',
  imports: [MatInputModule, MatFormFieldModule],
  templateUrl: './form-field.html',
  styleUrl: './form-field.scss',
})
export class FormField {
  label = input('');
  type = input('text');
  placeholder = input('');
}
