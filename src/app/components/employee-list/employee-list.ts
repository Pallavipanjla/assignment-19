import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { EmployeeService } from '../../services/employee.service';
import { Employee } from '../../models/employee.model';

@Component({
  selector: 'app-employee-list',
  templateUrl: './employee-list.html',
  standalone: false
})
export class EmployeeListComponent implements OnInit {

  employees: Employee[] = [];
  searchText = '';
  selectedDepartment = 'All';
  selectedGender = 'All';

  departments = ['All', 'HR', 'Engineering', 'Sales', 'Marketing', 'Finance'];
  genders = ['All', 'Male', 'Female', 'Other'];

  constructor(private employeeService: EmployeeService, private router: Router) {}

  ngOnInit() {
    this.loadEmployees();
  }

  loadEmployees() {
    this.employeeService.getEmployees().subscribe(data => {
      this.employees = data;
    });
  }

  onEdit(id: number) {
    this.router.navigate(['/employees/edit', id]);
  }

  onDelete(id: number) {
    if (confirm('Are you sure you want to delete this employee?')) {
      this.employeeService.deleteEmployee(id).subscribe(() => {
        this.loadEmployees();
      });
    }
  }

  clearFilters() {
    this.searchText = '';
    this.selectedDepartment = 'All';
    this.selectedGender = 'All';
  }
}
