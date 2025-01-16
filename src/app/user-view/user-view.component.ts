import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user-view',
  standalone: false,
  
  templateUrl: './user-view.component.html',
  styleUrl: './user-view.component.css'
})
export class UserViewComponent {
  constructor(private router: Router) {

  }

  goBack(): void {
    this.router.navigate(['/forward-view']);
  }
}
