import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ModuleCreateModel } from '../../models/module-create-modle';
import { UUIDTypes } from 'uuid';

@Injectable({
  providedIn: 'root'
})
export class ModuleService {

  private baseUrl = 'https://localhost:7174/api/module';

  constructor(private http: HttpClient) {}

  
  addModule(data: ModuleCreateModel): Observable<any> {
    return this.http.post(`${this.baseUrl}/create`, data, {
      headers: new HttpHeaders({
        'Content-Type': 'application/json'
      })
    });
  }

  getModulesByCourse(courseId: UUIDTypes): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/course/${courseId}`);
  }

  
  updateModule(moduleId: UUIDTypes, data: ModuleCreateModel): Observable<any> {
    return this.http.put(`${this.baseUrl}/${moduleId}`, data);
  }

  
  deleteModule(moduleId: string): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${moduleId}`);
  }
}
