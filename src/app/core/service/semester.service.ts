import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiResponse, Semester } from '../models';

@Injectable({
  providedIn: 'root'
})
export class SemesterService {
  private apiUrl = `${environment.apiUrl}/semesters`;

  constructor(private http: HttpClient) { }

  getAll(): Observable<ApiResponse<Semester[]>> {
    return this.http.get<ApiResponse<Semester[]>>(this.apiUrl);
  }

  getById(id: number): Observable<ApiResponse<Semester>> {
    return this.http.get<ApiResponse<Semester>>(`${this.apiUrl}/${id}`);
  }

  getByYearId(yearId: number): Observable<ApiResponse<Semester[]>> {
    return this.http.get<ApiResponse<Semester[]>>(`${this.apiUrl}/year/${yearId}`);
  }

  getCurrent(): Observable<ApiResponse<Semester>> {
    return this.http.get<ApiResponse<Semester>>(`${this.apiUrl}/current`);
  }

  create(semester: Semester): Observable<ApiResponse<Semester>> {
    return this.http.post<ApiResponse<Semester>>(this.apiUrl, semester);
  }

  update(id: number, semester: Semester): Observable<ApiResponse<Semester>> {
    return this.http.put<ApiResponse<Semester>>(`${this.apiUrl}/${id}`, semester);
  }

  delete(id: number): Observable<ApiResponse<void>> {
    return this.http.delete<ApiResponse<void>>(`${this.apiUrl}/${id}`);
  }
}

