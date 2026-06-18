import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { registerLocaleData } from '@angular/common';
import localeEnIn from '@angular/common/locales/en-IN';
import localeDe from '@angular/common/locales/de';

const locales = {
  'en-IN': localeEnIn,
  'de-DE': localeDe,
};

Object.values(locales).forEach(registerLocaleData);

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
