import { Component } from '@angular/core';

import { CandidateForm } from './candidate/candidate-form/candidate-form';
import { CandidateList } from './candidate/candidate-list/candidate-list';
import { InterviewForm } from './interview/interview-form/interview-form';
import { InterviewList } from './interview/interview-list/interview-list';
import { DashboardComponent } from './dashboard/dashboard';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CandidateForm,
    CandidateList,
    InterviewForm,
    InterviewList,
    DashboardComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}