import { Component, OnInit } from '@angular/core';
import { EmployeeService } from '../services/employee.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.html',
  standalone: false
})
export class DashboardComponent implements OnInit {

  totalEmployees = 0;
  totalDepartments = 0;

  constructor(private employeeService: EmployeeService) {}

  ngOnInit() {
    this.employeeService.getEmployees().subscribe(employees => {
      this.totalEmployees = employees.length;
      const depts = new Set(employees.map(e => e.department));
      this.totalDepartments = depts.size;
    });
  }
}
