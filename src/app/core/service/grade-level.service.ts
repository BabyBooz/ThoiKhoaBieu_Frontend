import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiResponse, GradeLevel } from '../models';

@Injectable({
  providedIn: 'root'
})
export class GradeLevelService {
  private apiUrl = `${environment.apiUrl}/grade-levels`;

  constructor(private http: HttpClient) { }

  getAll(): Observable<ApiResponse<GradeLevel[]>> {
    return this.http.get<ApiResponse<GradeLevel[]>>(this.apiUrl);
  }

  getById(id: number): Observable<ApiResponse<GradeLevel>> {
    return this.http.get<ApiResponse<GradeLevel>>(`${this.apiUrl}/${id}`);
  }

  getByCode(code: string): Observable<ApiResponse<GradeLevel>> {
    return this.http.get<ApiResponse<GradeLevel>>(`${this.apiUrl}/code/${code}`);
  }

  create(gradeLevel: GradeLevel): Observable<ApiResponse<GradeLevel>> {
    return this.http.post<ApiResponse<GradeLevel>>(this.apiUrl, gradeLevel);
  }

  update(id: number, gradeLevel: GradeLevel): Observable<ApiResponse<GradeLevel>> {
    return this.http.put<ApiResponse<GradeLevel>>(`${this.apiUrl}/${id}`, gradeLevel);
  }

  delete(id: number): Observable<ApiResponse<void>> {
    return this.http.delete<ApiResponse<void>>(`${this.apiUrl}/${id}`);
  }
}
