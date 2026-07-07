import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Interview } from '../models/interview';

@Injectable({
  providedIn: 'root'
})
export class InterviewService {

  private http = inject(HttpClient);

  private apiUrl = "http://127.0.0.1:8000/api/interviews/";

  getInterviews(): Observable<Interview[]> {
    return this.http.get<Interview[]>(this.apiUrl);
  }

  scheduleInterview(interview: Interview): Observable<Interview> {
    return this.http.post<Interview>(this.apiUrl, interview);
  }

  getInterview(id: number): Observable<Interview> {
    return this.http.get<Interview>(`${this.apiUrl}${id}/`);
  }

  updateStatus(id: number, status: string) {
    return this.http.patch(
      `${this.apiUrl}${id}/status/`,
      {
        status: status
      }
    );
  }

}