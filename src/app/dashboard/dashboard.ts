import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { DashboardService } from '../services/dashboard.service';
import { Dashboard } from '../models/dashboard';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class DashboardComponent implements OnInit {

  dashboard: Dashboard = {
    total_candidates: 0,
    total_interviews: 0,
    completed_interviews: 0,
    cancelled_interviews: 0,
    upcoming_interviews: 0
  };

  constructor(private dashboardService: DashboardService) {}

  ngOnInit(): void {

    this.dashboardService.getDashboard().subscribe({

      next: (response) => {
        console.log("Dashboard Response:", response);
        this.dashboard = response;
      },

      error: (error) => {
        console.log(error);
      }

    });

  }

}