# Employee Management - Angular CRUD

## Project Structure

```
src/
  app/
    components/
      employee-form/     → Add/Edit employee (Reactive Form + Validation)
      employee-list/     → List with Search, Filter (Pipe + Directive)
    dashboard/           → Stats dashboard (NgModule lazy-loaded)
    directives/          → HighlightSalaryDirective
    models/              → Employee model class
    pipes/               → EmployeeSearchPipe
    services/            → EmployeeService (HTTP CRUD)
    app.module.ts        → Main NgModule (NO standalone)
    app.routes.ts        → Router config
    app.ts               → Root component
  styles.css             → Global styles
db.json                  → JSON Server database
```

## How to Run

### Step 1 – Install dependencies
```bash
npm install
```

### Step 2 – Start JSON Server (backend)
```bash
npm run server
```
Runs at: http://localhost:3000/employees

### Step 3 – Start Angular app (new terminal)
```bash
npm start
```
Runs at: http://localhost:4200

---

## Key Concepts Used

| Concept | Where Used |
|---|---|
| NgModule (no standalone) | app.module.ts |
| HttpClient + Service | employee.service.ts |
| Reactive Forms | employee-form.ts |
| Form Validation | employee-form.html |
| Custom Pipe | employee-search.pipe.ts |
| Custom Directive | highlight-salary.directive.ts |
| Lazy Loading | dashboard.module.ts |
| Bootstrap 5 | styles + HTML templates |
| FormsModule (ngModel) | employee-list filters |
| JSON Server | db.json |

## API Endpoints (JSON Server)
- GET    /employees       → Get all
- GET    /employees/:id   → Get one
- POST   /employees       → Add new
- PUT    /employees/:id   → Update
- DELETE /employees/:id   → Delete
