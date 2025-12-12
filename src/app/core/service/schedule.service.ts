import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import { ApiResponse, Schedule } from '../models';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ScheduleService {

  private apiUrl = `${environment.apiUrl}/schedules`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<ApiResponse<Schedule[]>> {
    return this.http.get<ApiResponse<Schedule[]>>(this.apiUrl);
  }

  getById(id: number): Observable<ApiResponse<Schedule>> {
    return this.http.get<ApiResponse<Schedule>>(`${this.apiUrl}/${id}`);
  }

  create(schedule: Schedule): Observable<ApiResponse<Schedule>> {
    return this.http.post<ApiResponse<Schedule>>(this.apiUrl, schedule);
  }

  update(id: number, schedule: Schedule): Observable<ApiResponse<Schedule>> {
    return this.http.put<ApiResponse<Schedule>>(`${this.apiUrl}/${id}`, schedule);
  }

  delete(id: number): Observable<ApiResponse<void>> {
    return this.http.delete<ApiResponse<void>>(`${this.apiUrl}/${id}`);
  }

  getByClassId(classId: number): Observable<ApiResponse<Schedule[]>> {
    return this.http.get<ApiResponse<Schedule[]>>(`${this.apiUrl}/class/${classId}`);
  }

  getByTeacherId(teacherId: number): Observable<ApiResponse<Schedule[]>> {
    return this.http.get<ApiResponse<Schedule[]>>(`${this.apiUrl}/teacher/${teacherId}`);
  }

  getBySemesterId(semesterId: number): Observable<ApiResponse<Schedule[]>> {
    return this.http.get<ApiResponse<Schedule[]>>(`${this.apiUrl}/semester/${semesterId}`);
  }

  getByClassIdAndSemesterId(classId: number, semesterId: number): Observable<ApiResponse<Schedule[]>> {
    return this.http.get<ApiResponse<Schedule[]>>(`${this.apiUrl}/class/${classId}/semester/${semesterId}`);
  }

  getByTeacherIdAndSemesterId(teacherId: number, semesterId: number): Observable<ApiResponse<Schedule[]>> {
    return this.http.get<ApiResponse<Schedule[]>>(`${this.apiUrl}/teacher/${teacherId}/semester/${semesterId}`);
  }

  getScheduleDetails(yearName?: string, semesterId?: number, classId?: number): Observable<ApiResponse<any[]>> {
    let params = new HttpParams();
    if (yearName) {
      params = params.set('yearName', yearName);
    }
    if (semesterId) {
      params = params.set('semesterId', semesterId.toString());
    }
    if (classId) {
      params = params.set('classId', classId.toString());
    }
    return this.http.get<ApiResponse<any[]>>(`${this.apiUrl}/details`, { params });
  }
}
