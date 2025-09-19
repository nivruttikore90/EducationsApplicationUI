
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Student } from '../type/Student';

@Injectable({
  providedIn: 'root', // Make the service a singleton available throughout the app
})
export class StudentService {
  private apiUrl = 'https://localhost:7058/api'; // Replace with your actual API URL

  constructor(private http: HttpClient) { }

  getStudents(): Observable<Student[]> {
    // Fetch the student list from the server
    return this.http.get<Student[]>(`${this.apiUrl}/students`);
    debugger;
  }
  saveData(data: any): Observable<any> {
    debugger;
    return this.http.post<any>(`${this.apiUrl}/students/SaveInfo`, data);
  }
  updateStudent(id: number, data: any): Observable<any> {
    debugger;
    return this.http.put(`${this.apiUrl}/students/updateStudent/${id}`, data); // Adjust API endpoint as needed
  }
}
