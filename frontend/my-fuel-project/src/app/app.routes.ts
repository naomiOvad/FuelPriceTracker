import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { RegisterComponent } from './components/register/register.component';
import { LoginComponent } from './components/login/login.component';
import { FuelGraphComponent } from './components/fuel-graph/fuel-graph.component';
import { authGuard } from './services/auth.guard';
import { FuelViewComponent } from './components/fuel-view/fuel-view.component';

export const routes: Routes = [
    { path: '', component: HomeComponent },
    { path: 'register', component: RegisterComponent },
    { path: 'login', component: LoginComponent },
    { path: 'fuel-view', component: FuelViewComponent, canActivate: [authGuard] },
  ];
