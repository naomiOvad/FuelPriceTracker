import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  constructor(private router: Router) {}

  navigateToPrices() {
    const user = localStorage.getItem('user');
    if (user) {
      this.router.navigate(['/fuel-view']);
    } else {
      this.router.navigate(['/login']);
    }
  }
}
