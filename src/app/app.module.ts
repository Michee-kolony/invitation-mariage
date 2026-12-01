import { NgModule, isDevMode } from '@angular/core';
import { ServiceWorkerModule } from '@angular/service-worker';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

import { InvitationComponent } from './client/invitation/invitation.component';
import { CoverComponent } from './client/invitation/sections/cover/cover.component';
import { HeroComponent } from './client/invitation/sections/hero/hero.component';
import { CountdownComponent } from './client/invitation/sections/countdown/countdown.component';
import { CivilComponent } from './client/invitation/sections/civil/civil.component';
import { BlessingComponent } from './client/invitation/sections/blessing/blessing.component';
import { DetailsComponent } from './client/invitation/sections/details/details.component';
import { GalleryComponent } from './client/invitation/sections/gallery/gallery.component';
import { DrinksComponent } from './client/invitation/sections/drinks/drinks.component';
import { RsvpComponent } from './client/invitation/sections/rsvp/rsvp.component';
import { ClosingComponent } from './client/invitation/sections/closing/closing.component';
import { DownloadComponent } from './client/invitation/sections/download/download.component';
import { NavComponent } from './client/invitation/sections/nav/nav.component';

import { FloralComponent } from './shared/floral/floral.component';
import { RevealDirective } from './shared/reveal/reveal.directive';
import { IconComponent } from './shared/icon/icon.component';
import { PhotoComponent } from './shared/photo/photo.component';

import { RSVP_GATEWAY } from './core/rsvp/rsvp.model';
import { WhatsappRsvpGateway } from './core/rsvp/whatsapp-rsvp.gateway';

@NgModule({
  declarations: [
    AppComponent,
    InvitationComponent,
    CoverComponent,
    HeroComponent,
    CountdownComponent,
    CivilComponent,
    BlessingComponent,
    DetailsComponent,
    GalleryComponent,
    DrinksComponent,
    RsvpComponent,
    ClosingComponent,
    DownloadComponent,
    NavComponent,
    FloralComponent,
    RevealDirective,
    IconComponent,
    PhotoComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    // Cache hors ligne : visites suivantes instantanées, même en 2G ou sans réseau
    ServiceWorkerModule.register('ngsw-worker.js', {
      enabled: !isDevMode(),
      registrationStrategy: 'registerWhenStable:30000',
    }),
  ],
  providers: [
    // Canal d'envoi des confirmations de présence.
    // Pour brancher une API plus tard : remplacer WhatsappRsvpGateway par votre HttpRsvpGateway.
    { provide: RSVP_GATEWAY, useClass: WhatsappRsvpGateway },
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
