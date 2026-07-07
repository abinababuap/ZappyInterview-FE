export interface Interview {
  id?: number;
  candidate: number;
  recruiter_name: string;
  start_time: string;
  end_time: string;
  status: string;

  // Returned by backend (if serializer includes nested candidate)
  candidate_name?: string;
}