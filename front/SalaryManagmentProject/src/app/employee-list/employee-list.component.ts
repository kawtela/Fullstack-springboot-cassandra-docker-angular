import { Component, OnInit } from '@angular/core';
import { Employee } from '../employee';
import { EmployeeService } from '../employee.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-employee-list',
  standalone: false,
  
  templateUrl: './employee-list.component.html',
  styleUrl: './employee-list.component.css'
})
export class EmployeeListComponent implements OnInit {
  isPopupVisible = false;
  employees: Employee[] = [];
  employee: Employee = new Employee('','', '', '', '', '', '', 0, '');
  selectedEmployeeId: string | null = null;  
  searchTerm: string = '';
  filteredEmployees = this.employees;
  constructor(private employeeService: EmployeeService,private router: Router) { }
ngOnInit(): void {
  this.getAllEmployees();
}
private getAllEmployees() {
  this.employeeService.getAllEmployees().subscribe(data => {
    this.employees = data;
  });
}

updateEmployee(id: String){
  this.router.navigate(['update-employee', id]);
}
private getEmployees(){
  this.employeeService.getAllEmployees().subscribe(data => {
    this.employees = data;
  });
}

private getEmployeeByUsername(username: string){
  this.employeeService.getEmployeeByUsername(username).subscribe(data => {
    this.employees = data;
  });
}


onSubmit(username: string){
  console.log(this.employee);
   this.getEmployeeByUsername(username);
}



openPopup(employeeId: string): void {
  this.selectedEmployeeId = employeeId;
  this.isPopupVisible = true;
}

closePopup(): void {
  this.isPopupVisible = false;
  this.selectedEmployeeId = null;
}

confirmDelete(): void {
  if (this.selectedEmployeeId) {
    this.deleteEmployee(this.selectedEmployeeId);
  }
  this.closePopup();
}

deleteEmployee(id: String){
  this.employeeService.deleteEmployee(id).subscribe( (data: any) => {
    console.log(data);
    this.getEmployees();
  })
}


}
