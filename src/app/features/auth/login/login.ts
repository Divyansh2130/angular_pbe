import { Component, inject, OnInit, signal, effect, linkedSignal } from '@angular/core';
import { FormControl, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { catchError, debounceTime, finalize, tap, throttleTime, throwError } from 'rxjs';
import { AuthApiService } from '../services/auth-api.service';
import { UserStore } from '../../../core/stores/user.store';
import { Spinner } from '../../../shared/ui/loaders/spinner/spinner';

@Component({
  selector: 'auth-login',
  imports: [RouterLink, ReactiveFormsModule, Spinner],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export default class Login implements OnInit {
  authService = inject(AuthApiService);
  router = inject(Router);
  route = inject(ActivatedRoute);
  userStore = inject(UserStore);

  returnUrl: string = '/';

  isEmailTyping = signal(false);
  isPasswordTyping = signal(false);
  formSubmissionInProgress = signal(false);

  formMessage = signal<{ type?: 'error' | 'success' | 'warning'; message?: string }>({
    type: undefined,
    message: undefined,
  });

  loginForm = new FormGroup({
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email],
    }),
    password: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
  });

  handleLoginSubmit() {
    if (this.loginForm.invalid || !this.email?.value || !this.password?.value) {
      return;
    }

    this.authService
      .loginUserService({
        email: this.email.value,
        password: this.password.value,
      })
      .pipe(
        tap(() => {
          this.formSubmissionInProgress.set(true);
        }),
        catchError((err) => {
          this.formMessage.set({
            message: err.message,
            type: 'error',
          });

          return throwError(() => err);
        }),
        finalize(() => {
          this.formSubmissionInProgress.set(false);
        }),
      )
      .subscribe({
        next: (res) => {
          this.formMessage.set({
            message: 'Login successful.',
            type: 'success',
          });

          this.userStore.setLoginData(
            res.user.email,
            res.user.firstName,
            res.user.lastName,
            res.user.role,
          );
          this.router.navigateByUrl(this.returnUrl, {
            replaceUrl: true,
          });
        },
      });
  }

  constructor() {
    effect(() => {
      const inProgress = this.formSubmissionInProgress();

      if (!inProgress) {
        this.loginForm.enable();
      } else {
        this.loginForm.disable();
      }
    });
  }

  isEmailInvalid() {
    const c = this.email;
    return !!c && c.invalid && c.touched && !this.isEmailTyping();
  }

  isPasswordInvalid() {
    const c = this.password;
    return !!c && c.touched && c.invalid && !this.isPasswordTyping();
  }

  ngOnInit(): void {
    this.email?.valueChanges
      .pipe(
        tap(() => this.isEmailTyping.set(true)),
        debounceTime(500),
      )
      .subscribe(() => {
        this.isEmailTyping.set(false);
      });

    this.password?.valueChanges
      .pipe(
        tap(() => this.isPasswordTyping.set(true)),
        debounceTime(500),
      )
      .subscribe(() => {
        this.isPasswordTyping.set(false);
      });

    this.returnUrl = this.route.snapshot.queryParamMap.get('returnUrl') || '/';
  }

  get email() {
    return this.loginForm.get('email');
  }

  get password() {
    return this.loginForm.get('password');
  }
}
