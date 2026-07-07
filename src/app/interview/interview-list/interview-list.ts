import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Interview } from '../../models/interview';
import { InterviewService } from '../../services/interview.service';

@Component({
  selector: 'app-interview-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './interview-list.html',
  styleUrl: './interview-list.css'
})
export class InterviewList implements OnInit {

  interviews: Interview[] = [];

  constructor(private interviewService: InterviewService) {}

  ngOnInit(): void {
    this.loadInterviews();
  }

  loadInterviews() {
    this.interviewService.getInterviews().subscribe({
      next: (response) => {
        this.interviews = response;
        console.log(response, "========================")
      },
      error: (error) => {
        console.log(error);
      }
    });
  }

  updateStatus(interview: Interview, status: string) {

    if (!status) return;

    this.interviewService
      .updateStatus(interview.id!, status)
      .subscribe({

        next: () => {

          alert("Status Updated");

          this.loadInterviews();

        },

        error: (error) => {

          alert(JSON.stringify(error.error));

        }

      });

  }

}