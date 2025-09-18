import { Routes } from '@angular/router';
import { Header } from './header/header';
import { About } from './about/about';
import { NotFound } from './not-found/not-found';
import { Home } from './home/home';
import { ReactiveForm } from './reactive-form/reactive-form';
import { TemplateForm } from './template-form/template-form';
import { SimpleCounter } from './simple-counter/simple-counter';

export const routes: Routes = [
  { path: '', component: Home, pathMatch: 'full' },
  { path: 'about', component: About },
  { path: 'forms/reactive', component: ReactiveForm },
  { path: 'forms/template', component: TemplateForm },
  { path: 'counter', component: SimpleCounter },

  { path: '**', component: NotFound },
];
