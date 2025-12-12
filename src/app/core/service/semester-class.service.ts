import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiResponse, SemesterClass } from '../models';

@Injectable({
  providedIn: 'root'
})
export class SemesterClassService {
  private apiUrl = `${environment.apiUrl}/semester-classes`;

  constructor(private http: HttpClient) { }

  getAll(): Observable<ApiResponse<SemesterClass[]>> {
    return this.http.get<ApiResponse<SemesterClass[]>>(this.apiUrl);
  }

  getById(id: number): Observable<ApiResponse<SemesterClass>> {
    return this.http.get<ApiResponse<SemesterClass>>(`${this.apiUrl}/${id}`);
  }

  getBySemesterId(semesterId: number): Observable<ApiResponse<SemesterClass[]>> {
    return this.http.get<ApiResponse<SemesterClass[]>>(`${this.apiUrl}/semester/${semesterId}`);
  }

  getByClassId(classId: number): Observable<ApiResponse<SemesterClass[]>> {
    return this.http.get<ApiResponse<SemesterClass[]>>(`${this.apiUrl}/class/${classId}`);
  }

  create(semesterClass: SemesterClass): Observable<ApiResponse<SemesterClass>> {
    return this.http.post<ApiResponse<SemesterClass>>(this.apiUrl, semesterClass);
  }

  delete(id: number): Observable<ApiResponse<void>> {
    return this.http.delete<ApiResponse<void>>(`${this.apiUrl}/${id}`);
  }
}

