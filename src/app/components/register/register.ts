import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './register.html'
})
export class RegisterComponent {
  private authService = inject(AuthService);
  private router = inject(Router);

  userData = { name: '', email: '', password: '' };
  errorMessage = signal<string>('');
  isLoading = signal<boolean>(false);

  onSubmit() {
    this.isLoading.set(true);
    this.errorMessage.set('');
    
    this.authService.register(this.userData).subscribe({
      next: () => {
        // Automatically redirect to login upon successful registration
        this.router.navigate(['/login']);
      },
      error: (err) => {
        // Extract the exact message from our .NET backend
        this.errorMessage.set(err.error?.message || err.error?.errors?.Password?.[0] || 'Registration failed.');
        this.isLoading.set(false);
      }
    });
  }
}