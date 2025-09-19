import { Component } from '@angular/core';
import { EmployeeService } from '../employee.service';

@Component({
  selector: 'app-employee-import-component',
  standalone: false,
  
  templateUrl: './employee-import-component.component.html',
  styleUrl: './employee-import-component.component.css'
})
export class EmployeeImportComponentComponent {
  selectedFile: File | null = null;

  constructor(private employeeService: EmployeeService) {}

  onFileSelected(event: any): void {
    this.selectedFile = event.target.files[0];
  }

  onUpload(): void {
    if (this.selectedFile) {
      this.employeeService.importEmployees(this.selectedFile).subscribe({
        next: (response) => {
          alert('Importation réussie : ' + response);
        },

        error: (error) => {
          alert('Erreur lors de l\'importation : ' + error.error);
        }
      });
    } else {
      alert('Veuillez sélectionner un fichier.');
    }
  }
}
