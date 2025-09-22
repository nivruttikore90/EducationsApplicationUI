import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Department } from '../type/Department';
import { delay } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class DepartmentService {
  constructor() { }

  getDepartments(): Observable<Department[]> {
    const mockDepartments: Department[] = [
      { id: 1, name: 'Human Resources', location: 'Mumbai' },
      { id: 2, name: 'Engineering', location: 'Pune' },
      { id: 3, name: 'Marketing', location: 'Delhi' },
    ];

    // Simulate network delay
    return of(mockDepartments).pipe(delay(1000));
  }
}

// import { HttpClient } from '@angular/common/http';

// constructor(private http: HttpClient) {}

// getDepartments(): Observable<Department[]> {
//   return this.http.get<Department[]>('https://your-api-url/departments');
// }
