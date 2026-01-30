import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

import { CourseCreateModel } from '../../models/course-create-model';
import { CoursebaseModel } from '../../models/coursebasemodel';
import { UUIDTypes } from 'uuid';
@Injectable({
  providedIn: 'root',
})
export class CourseService {
  private baseUrl = 'https://localhost:7174/api/course';

  constructor(private http: HttpClient) {}

  // ✅ CREATE COURSE
  addCourse(data: CourseCreateModel): Observable<{ courseId: UUIDTypes }> {
    return this.http.post<{ courseId: string }>(`${this.baseUrl}`, data, {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
      }),
    });
  }

  // ✅ GET ALL COURSES
  getAllCourses(): Observable<CoursebaseModel[]> {
    return this.http.get<CoursebaseModel[]>(`${this.baseUrl}`);
  }

  // ✅ UPDATE COURSE
  updateCourse(id: UUIDTypes, data: CourseCreateModel): Observable<any> {
    return this.http.put(`${this.baseUrl}/${id}`, data, {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
      }),
    });
  }

  // ✅ DELETE COURSE
  deleteCourse(id: UUIDTypes): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }
}
