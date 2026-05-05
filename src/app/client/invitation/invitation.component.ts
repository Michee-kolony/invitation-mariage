import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-invitation',
  templateUrl: './invitation.component.html',
  styleUrl: './invitation.component.css'
})
export class InvitationComponent implements OnInit {
  showSplash = true;

  ngOnInit() {
    // Le splashscreen disparaît après 4 secondes
    setTimeout(() => {
      this.showSplash = false;
    }, 4000);
  }
}