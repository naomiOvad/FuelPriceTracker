
import { Component } from '@angular/core';
import { FuelFilterComponent } from './components/fuel-filter/fuel-filter.component';
import { FuelGraphComponent } from './components/fuel-graph/fuel-graph.component';
import { HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { RegisterComponent } from './components/register/register.component';
import { LoginComponent } from './components/login/login.component';
import { RouterOutlet } from '@angular/router';
import { RouterModule, Router } from '@angular/router';
import { FuelViewComponent } from './components/fuel-view/fuel-view.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, HttpClientModule, FuelFilterComponent, FuelGraphComponent,RegisterComponent,LoginComponent,RouterOutlet,RouterModule,FuelViewComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  constructor(private router: Router) {}

  isLoggedIn(): boolean {
    return !!localStorage.getItem('user');
  }

  logout() {
    localStorage.removeItem('user');
    this.router.navigate(['/']); 
  }
}
