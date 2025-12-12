import { Injectable } from '@angular/core';
import { ApiResponse, Class } from '../models';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
@Injectable({
  providedIn: 'root'
})
export class ClassService {
  private apiUrl = `${environment.apiUrl}/classes`;

  constructor(private http: HttpClient) { }

  getAll(): Observable<ApiResponse<Class[]>> {
    return this.http.get<ApiResponse<Class[]>>(this.apiUrl);
  }

  getById(id: number): Observable<ApiResponse<Class>> {
    return this.http.get<ApiResponse<Class>>(`${this.apiUrl}/${id}`);
  }

  getByGradeLevelId(gradeLevelId: number): Observable<ApiResponse<Class[]>> {
    return this.http.get<ApiResponse<Class[]>>(`${this.apiUrl}/grade-level/${gradeLevelId}`);
  }

  getByTeacherId(teacherId: number): Observable<ApiResponse<Class[]>> {
    return this.http.get<ApiResponse<Class[]>>(`${this.apiUrl}/teacher/${teacherId}`);
  }

  create(classEntity: Class): Observable<ApiResponse<Class>> {
    return this.http.post<ApiResponse<Class>>(this.apiUrl, classEntity);
  }

  update(id: number, classEntity: Class): Observable<ApiResponse<Class>> {
    return this.http.put<ApiResponse<Class>>(`${this.apiUrl}/${id}`, classEntity);
  }

  delete(id: number): Observable<ApiResponse<void>> {
    return this.http.delete<ApiResponse<void>>(`${this.apiUrl}/${id}`);
  }
}

