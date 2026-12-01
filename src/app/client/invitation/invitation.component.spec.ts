import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { InvitationComponent } from './invitation.component';

describe('InvitationComponent', () => {
  let fixture: ComponentFixture<InvitationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [InvitationComponent],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    }).compileComponents();
    fixture = TestBed.createComponent(InvitationComponent);
    fixture.detectChanges();
  });

  it('locks scrolling until the invitation is opened', () => {
    expect(document.body.classList).toContain('is-locked');
    fixture.componentInstance.onOpened();
    expect(document.body.classList).not.toContain('is-locked');
  });
});
