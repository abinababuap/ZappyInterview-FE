import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, Subject } from 'rxjs';
import { Candidate } from '../models/candidate';

@Injectable({
  providedIn: 'root'
})
export class CandidateService {

  private http = inject(HttpClient);

  private apiUrl = 'http://127.0.0.1:8000/api/candidates/';

  private refreshSubject = new Subject<void>();

  refresh$ = this.refreshSubject.asObservable();

  getCandidates(): Observable<Candidate[]> {
    console.log("API URL:", this.apiUrl);
    return this.http.get<Candidate[]>(this.apiUrl);
  }

  addCandidate(candidate: Candidate): Observable<Candidate> {
    return this.http.post<Candidate>(this.apiUrl, candidate);
  }

  notifyRefresh() {
    this.refreshSubject.next();
  }
}