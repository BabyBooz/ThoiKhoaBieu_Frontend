import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { ApiResponse, PeriodTime } from '../models';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class PeriodTimeService {

  private apiUrl = `${environment.apiUrl}/period-times`;

  constructor(private http: HttpClient) { }

  getAll(): Observable<ApiResponse<PeriodTime[]>> {
    return this.http.get<ApiResponse<PeriodTime[]>>(this.apiUrl);
  }

  getById(id: number): Observable<ApiResponse<PeriodTime>> {
    return this.http.get<ApiResponse<PeriodTime>>(`${this.apiUrl}/${id}`);
  }

  getByPeriodNumber(periodNumber: number): Observable<ApiResponse<PeriodTime>> {
    return this.http.get<ApiResponse<PeriodTime>>(`${this.apiUrl}/period/${periodNumber}`);
  }

  create(periodTime: PeriodTime): Observable<ApiResponse<PeriodTime>> {
    return this.http.post<ApiResponse<PeriodTime>>(this.apiUrl, periodTime);
  }

  update(id: number, periodTime: PeriodTime): Observable<ApiResponse<PeriodTime>> {
    return this.http.put<ApiResponse<PeriodTime>>(`${this.apiUrl}/${id}`, periodTime);
  }

  delete(id: number): Observable<ApiResponse<void>> {
    return this.http.delete<ApiResponse<void>>(`${this.apiUrl}/${id}`);
  }
}
