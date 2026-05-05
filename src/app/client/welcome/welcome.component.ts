import { Component, ViewChild, ElementRef, OnInit } from '@angular/core';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

@Component({
  selector: 'app-welcome',
  templateUrl: './welcome.component.html',
  styleUrl: './welcome.component.css'
})
export class WelcomeComponent implements OnInit {

  @ViewChild('invitationCard') invitationCard!: ElementRef;

  showSplash = true;
  opened = false;

  nom = '';
  message = '';
  messageSent = false;

  viande = '';
  prefSaved = false;

  boissons = [
    { name: 'Tembo', selected: false },
    { name: 'Castel', selected: false },
    { name: 'Heineken', selected: false },
    { name: 'Beaufort', selected: false },
    { name: 'Nkoyi', selected: false },
    { name: 'Savana', selected: false },
    { name: 'Coca', selected: false },
    { name: 'Fanta', selected: false },
    { name: 'Vitalo', selected: false },
    { name: 'Maltine', selected: false },
    { name: 'Turbo', selected: false }
  ];

  ngOnInit() {
    setTimeout(() => {
      this.showSplash = false;
    }, 2500);
  }

  openInvitation() {
    this.opened = true;
  }

  sendMessage() {
    if (!this.message) return;
    this.messageSent = true;
  }

  savePreferences() {
    this.prefSaved = true;
  }

  async downloadPDF() {
    const element = this.invitationCard.nativeElement;

    const noPrint = element.querySelectorAll('.no-print');
    noPrint.forEach((el: any) => el.style.display = 'none');

    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true
    });

    const imgData = canvas.toDataURL('image/png');

    const pdf = new jsPDF('p', 'mm', 'a4');

    const imgWidth = 190;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    pdf.addImage(imgData, 'PNG', 10, 10, imgWidth, imgHeight);

    pdf.save('invitation.pdf');

    noPrint.forEach((el: any) => el.style.display = 'block');
  }
}