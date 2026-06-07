import { Component } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';

@Component({
  selector: 'app-topbar',
  imports: [],
  templateUrl: './topbar.html',
  styleUrl: './topbar.css',
})
export class Topbar {

  pageTitle: string = 'AutoGest';

  constructor(private router: Router) {
    this.router.events.subscribe((event) => {
      if(event instanceof NavigationEnd) {
        if(this.router.url.includes('/customers')) {
          this.pageTitle = 'Gestão de Clientes';
        }
        else if(this.router.url.includes('/dashboard')) {
          this.pageTitle = 'Dashboard';
        }else {
          this.pageTitle = 'AutoGest 🚗';
        }
      }
    })
  }
}
