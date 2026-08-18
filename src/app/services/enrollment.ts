import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Enrollment } from '../Models/enrollment.model';

@Injectable({
  providedIn: 'root'
})
export class EnrollmentService {
  private http = inject(HttpClient);
  // 📍 Course ID 1 
  private baseUrl = 'http://localhost:5000/api/V1/courses';

  private headers = new HttpHeaders({
    'X-Training-User': 'admin',
  });

  getAll(courseId: number = 1): Observable<Enrollment[]> {
    return this.http.get<Enrollment[]>(`${this.baseUrl}/${courseId}/enrollments`, {
      headers: this.headers,
    });
  }

  approve(id: string): Observable<void> {
    return this.http.post<void>(`http://localhost:5000/api/V1/enrollments/${id}/approve`, {}, {
      headers: this.headers,
    });
  }
}