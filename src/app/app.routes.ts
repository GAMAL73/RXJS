import { Routes } from '@angular/router';
import { Test } from './observable/test';
import { RXJSOperator } from './rxjs-operator/rxjs-operator';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/observable',
    pathMatch: 'full'
  },
  {
    path: 'observable',
    component: Test
  },
  {
    path: 'rxjs',
    component: RXJSOperator
  },
  {
    path: '**',
    redirectTo: '/observable'
  }
];
