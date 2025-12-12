import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiResponse, StudentSemesterClass } from '../models';

@Injectable({
  providedIn: 'root'
})
export class StudentClassService {
  private apiUrl = `${environment.apiUrl}/student-semester-classes`;

  constructor(private http: HttpClient) { }

  getAll(): Observable<ApiResponse<StudentSemesterClass[]>> {
    return this.http.get<ApiResponse<StudentSemesterClass[]>>(this.apiUrl);
  }

  getById(id: number): Observable<ApiResponse<StudentSemesterClass>> {
    return this.http.get<ApiResponse<StudentSemesterClass>>(`${this.apiUrl}/${id}`);
  }

  getByStudentId(studentId: number): Observable<ApiResponse<StudentSemesterClass[]>> {
    return this.http.get<ApiResponse<StudentSemesterClass[]>>(`${this.apiUrl}/student/${studentId}`);
  }

  getByClassId(classId: number): Observable<ApiResponse<StudentSemesterClass[]>> {
    return this.http.get<ApiResponse<StudentSemesterClass[]>>(`${this.apiUrl}/class/${classId}`);
  }

  getBySemesterId(semesterId: number): Observable<ApiResponse<StudentSemesterClass[]>> {
    return this.http.get<ApiResponse<StudentSemesterClass[]>>(`${this.apiUrl}/semester/${semesterId}`);
  }

  getByClassIdAndSemesterId(classId: number, semesterId: number): Observable<ApiResponse<StudentSemesterClass[]>> {
    return this.http.get<ApiResponse<StudentSemesterClass[]>>(`${this.apiUrl}/class/${classId}/semester/${semesterId}`);
  }

  create(studentSemesterClass: StudentSemesterClass): Observable<ApiResponse<StudentSemesterClass>> {
    return this.http.post<ApiResponse<StudentSemesterClass>>(this.apiUrl, studentSemesterClass);
  }

  delete(id: number): Observable<ApiResponse<void>> {
    return this.http.delete<ApiResponse<void>>(`${this.apiUrl}/${id}`);
  }
}
