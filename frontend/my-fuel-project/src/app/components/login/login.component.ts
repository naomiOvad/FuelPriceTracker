import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';


@Component({
  selector: 'app-login',
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  email = '';
  password = '';
  message = '';

  constructor(private authService: AuthService, private router: Router) {}

  onLogin() {
    this.email = this.email.trim();
    this.password = this.password.trim();
  
    if (!this.email || !this.password) {
      this.message = 'אנא מלא/י את כל השדות';
      return;
    }
  
    this.authService.login(this.email, this.password).subscribe({
      next: user => {
        if (user && user.passwordHash === this.password) {
          this.message = 'התחברת בהצלחה!';
          localStorage.setItem('user', JSON.stringify(user));
          this.router.navigate(['/fuel-view']);
        } else {
          this.message = 'סיסמה שגויה או משתמש לא קיים';
        }
      },
      error: () => {
        this.message = 'שגיאה בשרת';
      }
    });
  }
  
}
