import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { InvitationComponent } from './client/invitation/invitation.component';

const routes: Routes = [
  { path: '', component: InvitationComponent, title: 'Sffen & Gally — Invitation de mariage' },
  { path: '**', redirectTo: '' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
