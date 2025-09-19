import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Employee } from './employee';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {
  
  private baseUrl = 'http://localhost:8080/api/employees';
  httpClient: any;

  constructor(private http: HttpClient) { 

  }
  getEmployeeByUsername(username: string): Observable<Employee[]> {
    return this.http.get<Employee[]>(`${this.baseUrl}/username/${username}`);
  }

  getAllEmployees():Observable<Employee[]> {
    return this.http.get<Employee[]>(`${this.baseUrl}`);
  }
  createEmployee(employee: Employee): Observable<Object> {
    
    return this.http.post(`${this.baseUrl}`, employee);
  }
  getEmployeeById(id: string): Observable<Employee>{
    return this.http.get<Employee>(`${this.baseUrl}/${id}`);
  }

  updateEmployee(id: string, employee: Employee): Observable<Object>{
    return this.http.put(`${this.baseUrl}/${id}`, employee);
  }
  confirmDelete(employeeId: string): void {
    const confirmed = window.confirm('Are you sure you want to delete this employee?');
    if (confirmed) {
        this.deleteEmployee(employeeId);
    }
}
  deleteEmployee(id: String): Observable<Object>{
    return this.http.delete(`${this.baseUrl}/${id}`);
  }
  exportEmployees(): Observable<Blob> {
    return this.http.get(`${this.baseUrl}/export`, { responseType: 'blob' });
  }

  importEmployees(file: File): Observable<any> {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post(`${this.baseUrl}/import`, formData, { responseType: 'text' });
  }
}
