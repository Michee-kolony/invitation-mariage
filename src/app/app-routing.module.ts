import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { InvitationComponent } from './client/invitation/invitation.component';
import { WelcomeComponent } from './client/welcome/welcome.component';

const routes: Routes = [
  {path:'', redirectTo:'invitation', pathMatch:'full'},
  {path:'invitation', component: InvitationComponent,
    children:[
      {path:'', redirectTo:'welcome', pathMatch:'full'},
      {path:'welcome', component: WelcomeComponent}
    ]
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
