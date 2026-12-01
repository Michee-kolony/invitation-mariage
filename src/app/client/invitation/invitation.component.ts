import { Component, OnDestroy, OnInit } from '@angular/core';

/**
 * Page de l'invitation : couverture (enveloppe) puis l'ensemble des sections.
 * L'ordre des sections se modifie dans invitation.component.html.
 */
@Component({
  selector: 'app-invitation',
  templateUrl: './invitation.component.html',
})
export class InvitationComponent implements OnInit, OnDestroy {
  isOpened = false;

  ngOnInit(): void {
    document.body.classList.add('is-locked');
  }

  onOpened(): void {
    this.isOpened = true;
    document.body.classList.remove('is-locked');
    window.scrollTo({ top: 0 });
  }

  ngOnDestroy(): void {
    document.body.classList.remove('is-locked');
  }
}
