import { CommonModule } from '@angular/common';
import { Component,inject  } from '@angular/core';
import { FormGroup, FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import{SharedService} from '../shared/shared.service'
import { Router } from '@angular/router';

@Component({
  selector: 'app-user',
   imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './user.component.html',
  styleUrl: './user.component.css'
})
export class UserComponent {
form: FormGroup;
   sharedService=inject(SharedService)
   route=inject(Router)
  showSpinner = false;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      user: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
      address: ['', Validators.required],
      location: ['', Validators.required]
    });
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.showSpinner = true;

    setTimeout(() => {
      this.showSpinner = false;
      console.log(this.form.value);
      this.sharedService.setSignal(this.form.value)
      this.route.navigate(['/details'])
    }, 2000);
  }
}
