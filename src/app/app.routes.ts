import { Routes } from '@angular/router';
import { Question } from './question/question';
import { Celebration } from './celebration/celebration';

export const routes: Routes = [
  { path: '', component: Question },
  { path: 'celebration', component: Celebration },
  { path: '**', redirectTo: '' },
];
