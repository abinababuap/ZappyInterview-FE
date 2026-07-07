import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { Candidate } from '../../models/candidate';
import { CandidateService } from '../../services/candidate.service';

@Component({
  selector: 'app-candidate-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './candidate-form.html',
  styleUrl: './candidate-form.css',
})
export class CandidateForm {

  constructor(private candidateService: CandidateService) {}

  skillsInput = '';

  candidate: Candidate = {
    name: '',
    email: '',
    phone_number: '',
    experience_years: 0,
    skills: []
  };

  submit() {

    this.candidate.skills = this.skillsInput
      .split(',')
      .map(skill => skill.trim())
      .filter(skill => skill);

    this.candidateService.addCandidate(this.candidate).subscribe({

      next: (response) => {
        console.log(response);

        alert("Candidate Added Successfully");

        // Refresh the candidate list
        this.candidateService.notifyRefresh();

        // Clear the form
        this.candidate = {
          name: '',
          email: '',
          phone_number: '',
          experience_years: 0,
          skills: []
        };

        this.skillsInput = '';
      },

      error: (error) => {
        console.log(error.error);
        alert(JSON.stringify(error.error));
      }

    });

  }
}