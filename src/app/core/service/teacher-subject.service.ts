import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { ApiResponse, TeacherSubject } from '../models';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class TeacherSubjectService {

  private apiUrl = `${environment.apiUrl}/teacher-subjects`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<ApiResponse<TeacherSubject[]>> {
    return this.http.get<ApiResponse<TeacherSubject[]>>(this.apiUrl);
  }

  getById(id: number): Observable<ApiResponse<TeacherSubject>> {
    return this.http.get<ApiResponse<TeacherSubject>>(`${this.apiUrl}/${id}`);
  }

  getByTeacherId(teacherId: number): Observable<ApiResponse<TeacherSubject[]>> {
    return this.http.get<ApiResponse<TeacherSubject[]>>(`${this.apiUrl}/teacher/${teacherId}`);
  }

  getBySubjectId(subjectId: number): Observable<ApiResponse<TeacherSubject[]>> {
    return this.http.get<ApiResponse<TeacherSubject[]>>(`${this.apiUrl}/subject/${subjectId}`);
  }

  create(teacherSubject: TeacherSubject): Observable<ApiResponse<TeacherSubject>> {
    return this.http.post<ApiResponse<TeacherSubject>>(this.apiUrl, teacherSubject);
  }


  delete(id: number): Observable<ApiResponse<void>> {
    return this.http.delete<ApiResponse<void>>(`${this.apiUrl}/${id}`);
  }
}
