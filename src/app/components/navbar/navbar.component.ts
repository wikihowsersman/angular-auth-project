
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { LoadingService } from '../../services/loading.service';

@Component({
    selector: 'app-navbar',
    templateUrl: './navbar.component.html',
    styleUrls: ['./navbar.component.css'],
    standalone: false
})
export class NavbarComponent {
  isLoggedIn$ = this.auth.isLoggedIn$;
  loading$ = this.loading.loading$;

  constructor(private auth: AuthService, private router: Router, private loading: LoadingService) {}

  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
