import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { Candidate } from '../../models/candidate';
import { Interview } from '../../models/interview';

import { CandidateService } from '../../services/candidate.service';
import { InterviewService } from '../../services/interview.service';

@Component({
  selector: 'app-interview-form',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './interview-form.html',
  styleUrl: './interview-form.css'
})
export class InterviewForm implements OnInit {

  candidates: Candidate[] = [];

  interview: Interview = {
    candidate: 0,
    recruiter_name: '',
    start_time: '',
    end_time: '',
    status: 'Scheduled'
  };

  constructor(
    private candidateService: CandidateService,
    private interviewService: InterviewService
  ) {}

  ngOnInit(): void {
    this.loadCandidates();
  }

  loadCandidates() {
    this.candidateService.getCandidates().subscribe({
      next: (response) => {
        console.log("Candidates:", response);
        this.candidates = response;
      },
      error: (error) => {
        console.log(error);
      }
    });
  }

  submit() {

    this.interviewService.scheduleInterview(this.interview)
      .subscribe({

        next: (response) => {

          alert("Interview Scheduled Successfully");

          console.log(response);

          this.interview = {
            candidate: 0,
            recruiter_name: '',
            start_time: '',
            end_time: '',
            status: 'Scheduled'
          };

        },

        error: (error) => {

  let errorMessage = '';

  if (error.error) {

    Object.keys(error.error).forEach(key => {

      const value = error.error[key];

      if (Array.isArray(value)) {
        errorMessage += value.join('\n') + '\n';
      } else {
        errorMessage += value + '\n';
      }

    });

  } else {

    errorMessage = "Something went wrong.";

  }

  alert(errorMessage);

}

      });

  }

}