import { Component } from '@angular/core';
import { EmployeeService } from './employee.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  standalone: false,
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'SalaryManagmentProject';
  constructor(private employeeService: EmployeeService) {}

  downloadEmployees() {
    this.employeeService.exportEmployees().subscribe(blob => {
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'employees.json';
      link.click();
      window.URL.revokeObjectURL(url); // Libère la mémoire associée à l'URL.
    }, error => {
      console.error('Erreur lors du téléchargement :', error);
    });
  }
}
