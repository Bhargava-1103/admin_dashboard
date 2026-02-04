import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-analytics',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="dashboard-container">
      <aside class="sidebar">
        <div class="sidebar-header">
          <div class="logo">
            <span class="logo-text">Insights Panel</span>
          </div>
        </div>

        <nav class="sidebar-nav">
          <a routerLink="/dashboard" class="nav-item">
            Home
          </a>

          <a routerLink="/analytics" routerLinkActive="active" class="nav-item">
            Insights
          </a>

          <a *ngIf="authService.isAdmin()" routerLink="/users" class="nav-item">
            Manage Users
          </a>
        </nav>

        <div class="sidebar-footer">
          <button (click)="logout()" class="btn-logout">
            Sign Out
          </button>
        </div>
      </aside>

      <main class="main-content">
        <div class="content-header">
          <div>
            <h1>Analytics Overview</h1>
            <p class="text-muted">Track performance, trends and system activity.</p>
          </div>
        </div>

        <div class="charts-grid">
          <div class="card">
            <div class="card-header">
              <h3>Performance Summary</h3>
              <span class="badge badge-primary">Live</span>
            </div>
            <p class="text-muted">
              This section displays analytical insights and performance metrics.
            </p>
          </div>

          <div class="card">
            <div class="card-header">
              <h3>User Behaviour</h3>
              <span class="badge badge-success">Updated</span>
            </div>
            <p class="text-muted">
              Monitor user engagement trends and growth patterns.
            </p>
          </div>
        </div>

        <div class="quick-stats">
          <div class="card">
            <h3>Report Notes</h3>
            <p class="text-muted">
              Analytics modules can be extended to include charts, reports and KPI tracking.
            </p>
          </div>
        </div>
      </main>
    </div>
  `,
  styleUrls: ['../dashboard/dashboard.component.css']
})
export class AnalyticsComponent {
  constructor(public authService: AuthService, private router: Router) {}

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
