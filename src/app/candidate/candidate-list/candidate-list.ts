import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';

import { Candidate } from '../../models/candidate';
import { CandidateService } from '../../services/candidate.service';

@Component({
  selector: 'app-candidate-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './candidate-list.html',
  styleUrl: './candidate-list.css'
})
export class CandidateList implements OnInit {

  candidates: Candidate[] = [];

  constructor(
    private candidateService: CandidateService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadCandidates();

    this.candidateService.refresh$.subscribe(() => {
      this.loadCandidates();
    });
  }

  loadCandidates() {
    this.candidateService.getCandidates().subscribe({
      next: (response) => {
        this.candidates = [...response];
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error(error);
      }
    });
  }
}