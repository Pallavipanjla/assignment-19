import { Pipe, PipeTransform } from '@angular/core';
import { Employee } from '../models/employee.model';

@Pipe({
  name: 'employeeSearch',
  standalone: false
})
export class EmployeeSearchPipe implements PipeTransform {

  transform(employees: Employee[], searchText: string, department: string, gender: string): Employee[] {
    if (!employees) return [];

    return employees.filter(emp => {
      const matchSearch = !searchText ||
        emp.employeeName.toLowerCase().includes(searchText.toLowerCase()) ||
        emp.email.toLowerCase().includes(searchText.toLowerCase()) ||
        emp.department.toLowerCase().includes(searchText.toLowerCase());

      const matchDept = !department || department === 'All' || emp.department === department;
      const matchGender = !gender || gender === 'All' || emp.gender === gender;

      return matchSearch && matchDept && matchGender;
    });
  }
}
