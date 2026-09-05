import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Enrollment } from '../Models/enrollment.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class EnrollmentService {
  private http = inject(HttpClient);
  private baseUrl = `${environment.apiUrl}/V1/courses`;

  private headers = new HttpHeaders({
    'X-Training-User': 'admin',
  });

  getAll(courseId: number = 1): Observable<Enrollment[]> {
    return this.http.get<Enrollment[]>(`${this.baseUrl}/${courseId}/enrollments`, {
      headers: this.headers,
    });
  }

  approve(id: string): Observable<void> {
    return this.http.post<void>(`${environment.apiUrl}/V1/enrollments/${id}/approve`, {}, {
      headers: this.headers,
    });
  }
}