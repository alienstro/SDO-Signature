import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { EndorseComponent } from '../endorse/endorse.component';
import { LoanDetails } from '../interface/interfaces';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-user-view',
  standalone: false,

  templateUrl: './user-view.component.html',
  styleUrl: './user-view.component.css'
})
export class UserViewComponent {
  application_id!: number;

  constructor(
    private router: Router,
    private dialog: MatDialog,
  ) {

  }

  goBack(): void {
    this.router.navigate(['/forward-view']);
  }

  openEndorse(): void {
    this.dialog.open(EndorseComponent, { width: '50rem', maxWidth: '50rem', height: '21.5rem', data: { application_id: this.application_id } })
  }
}
