import { Component } from '@angular/core';
import { AuthService, User } from './../../services/auth.service'
import { FormsModule } from '@angular/forms'; 
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';


@Component({
  selector: 'app-register',
  imports: [FormsModule,CommonModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss'
})
export class RegisterComponent {
  user: User = {
    username: '',
    passwordHash: '',
    email: ''
  };
  message: string = '';

  constructor(private authService: AuthService, private router: Router) {}



  register() {
    // הסרה של רווחים וקלטים ריקים
    this.user.username = this.user.username?.trim();
    this.user.passwordHash = this.user.passwordHash?.trim();
    this.user.email = this.user.email?.trim();
  
    if (!this.user.username || !this.user.passwordHash || !this.user.email) {
      this.message = 'יש למלא את כל השדות';
      setTimeout(() => this.message = '', 2000);
      return;
    }
  
    this.authService.register(this.user).subscribe({
      next: () => {
      localStorage.setItem('user', JSON.stringify(this.user));
      this.message = 'נרשמת בהצלחה';
      this.router.navigate(['/fuel-view']);
      setTimeout(() => {
          this.user = {
            username: '',
            passwordHash: '',
            email: ''
          };
          this.message='';
        }, 600);

        console.log("ok");
      },
      error: err => {
        console.log("not ok", err);
        this.message = err.error?.message || 'שגיאה בהרשמה';
        setTimeout(() => this.message = '', 2000);
      }
    });
  }
  
  

}
