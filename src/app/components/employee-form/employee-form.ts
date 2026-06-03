import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { EmployeeService } from '../../services/employee.service';
import { Employee } from '../../models/employee.model';

@Component({
  selector: 'app-employee-form',
  templateUrl: './employee-form.html',
  standalone: false
})
export class EmployeeFormComponent implements OnInit {

  employeeForm!: FormGroup;
  isEditMode = false;
  id!: number;

  departments = ['HR', 'Engineering', 'Sales', 'Marketing', 'Finance'];

  designations: { [key: string]: string[] } = {
    HR: ['HR Manager', 'HR Executive', 'Recruiter'],
    Engineering: ['Software Engineer', 'DevOps Engineer', 'Tech Lead'],
    Sales: ['Sales Manager', 'Sales Executive', 'Business Dev Manager'],
    Marketing: ['Brand Manager', 'Marketing Executive', 'Content Writer'],
    Finance: ['Accountant', 'Finance Manager', 'Analyst']
  };

  availableDesignations: string[] = [];

  constructor(
    private fb: FormBuilder,
    private employeeService: EmployeeService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

 ngOnInit() {

  this.employeeForm = this.fb.group({
    employeeName: ['', [Validators.required, Validators.minLength(3)]],
    age: ['', [Validators.required, Validators.min(18), Validators.max(65)]],
    gender: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
    department: ['', Validators.required],
    designation: ['', Validators.required],
    salary: ['', [Validators.required, Validators.min(1)]],
    profileImage: ['']
  });


    this.id = this.route.snapshot.params['id'];
    if (this.id) {
      this.isEditMode = true;
      this.employeeService.getEmployeeById(this.id).subscribe(emp => {
        this.availableDesignations = this.designations[emp.department] || [];
        this.employeeForm.patchValue(emp);
      });
    }
  }

  onDepartmentChange() {
    const dept = this.employeeForm.get('department')?.value;
    this.availableDesignations = this.designations[dept] || [];
    this.employeeForm.get('designation')?.setValue('');
  }

  onSubmit() {
    if (this.employeeForm.invalid) {
      this.employeeForm.markAllAsTouched();
      return;
    }

    const employee: Employee = this.employeeForm.value;

    if (this.isEditMode) {
      this.employeeService.updateEmployee(this.id, employee).subscribe(() => {
        this.router.navigate(['/employees/list']);
      });
    } else {
      this.employeeService.addEmployee(employee).subscribe(() => {
        this.router.navigate(['/employees/list']);
      });
    }
  }

  onReset() {
    this.employeeForm.reset();
    this.availableDesignations = [];
  }

  onCancel() {
    this.router.navigate(['/employees/list']);
  }

  get f() {
    return this.employeeForm.controls;
  }
}
