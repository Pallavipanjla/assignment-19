import { Component } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false
})
export class AppComponent {

  pageTitle = 'Dashboard';
  pageSubtitle = 'Overview';

  routeMap: { [key: string]: { title: string; subtitle: string } } = {
    '/dashboard': { title: 'Dashboard', subtitle: 'Overview' },
    '/employees/add': { title: 'Add Employee', subtitle: 'Register a new employee' },
    '/employees/list': { title: 'Employee List', subtitle: 'All employee records' }
  };

  constructor(private router: Router) {
    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        const url = event.urlAfterRedirects;
        const editMatch = url.match(/\/employees\/edit\/(\d+)/);
        if (editMatch) {
          this.pageTitle = 'Edit Employee';
          this.pageSubtitle = 'Update employee details';
        } else {
          const route = this.routeMap[url] || { title: 'Dashboard', subtitle: '' };
          this.pageTitle = route.title;
          this.pageSubtitle = route.subtitle;
        }
      }
    });
  }
}
