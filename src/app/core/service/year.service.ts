﻿import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiResponse, Year } from '../models';

@Injectable({
  providedIn: 'root'
})
export class YearService {

  private apiUrl = `${environment.apiUrl}/years`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<ApiResponse<Year[]>> {
    return this.http.get<ApiResponse<Year[]>>(this.apiUrl);
  }

  getById(id: number): Observable<ApiResponse<Year>> {
    return this.http.get<ApiResponse<Year>>(`${this.apiUrl}/${id}`);
  }

  getByName(name: string): Observable<ApiResponse<Year>> {
    return this.http.get<ApiResponse<Year>>(`${this.apiUrl}/name/${name}`);
  }

  create(year: Year): Observable<ApiResponse<Year>> {
    return this.http.post<ApiResponse<Year>>(this.apiUrl, year);
  }

  update(id: number, year: Year): Observable<ApiResponse<Year>> {
    return this.http.put<ApiResponse<Year>>(`${this.apiUrl}/${id}`, year);
  }

  delete(id: number): Observable<ApiResponse<void>> {
    return this.http.delete<ApiResponse<void>>(`${this.apiUrl}/${id}`);
  }

}
