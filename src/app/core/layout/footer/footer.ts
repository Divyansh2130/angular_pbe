import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { FOOTER_DATA } from '../../constants/static.constants';
import { RouterLink } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { JsonPipe } from '@angular/common';
import { debounceTime } from 'rxjs';

@Component({
  standalone: true,
  selector: 'app-footer',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './footer.html',
  styles: ``,
})
export class Footer implements OnInit {
  data = FOOTER_DATA.quickLinks;
  social = FOOTER_DATA.social as {
    title: string;
    logo: SafeHtml | string;
    link: string;
  }[];

  isSubscriptionFormSubmitted = false;
  showEmailError = false;

  constructor(private domSanitizer: DomSanitizer) {}

  subscriptionEmail = new FormGroup({
    email: new FormControl<string>('', [Validators.email, Validators.required]),
  });

  get email() {
    return this.subscriptionEmail.get('email');
  }

  subscriptionFormOnSubmit() {
    this.isSubscriptionFormSubmitted = true;

    if (this.subscriptionEmail.invalid) {
      this.subscriptionEmail.markAllAsTouched(); // triggers validation UI
      return;
    }

    alert(this.subscriptionEmail.value.email);
  }

  ngOnInit(): void {
    this.social = this.social.map((media) => ({
      ...media,
      logo:
        typeof media.logo === 'string'
          ? this.domSanitizer.bypassSecurityTrustHtml(media.logo)
          : media.logo,
    }));

    this.subscriptionEmail?.valueChanges
      .pipe(debounceTime(500)) // wait 500ms after typing stops
      .subscribe(() => {
        this.showEmailError = this.email?.invalid ?? false;
      });
  }
}
