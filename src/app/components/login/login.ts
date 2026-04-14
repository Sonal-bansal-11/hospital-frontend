import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './login.html'
})
export class LoginComponent {
  private authService = inject(AuthService);
  private router = inject(Router);

  credentials = { email: '', password: '' };
  errorMessage = signal<string>('');
  isLoading = signal<boolean>(false);

  onSubmit() {
    this.isLoading.set(true);
    this.errorMessage.set('');
    
    this.authService.login(this.credentials).subscribe({
      next: () => {
        // Successful login, guard will now allow access
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        this.errorMessage.set(err.error?.message || 'Invalid email or password.');
        this.isLoading.set(false);
      }
    });
  }
}