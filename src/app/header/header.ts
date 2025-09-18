import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterModule } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [CommonModule, RouterLink, RouterLinkActive, RouterModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header implements OnInit {
  ngOnInit(): void {
    console.log('Header Loaded');
  }
  loggedIn = false;
  name = 'Chris';

  constructor(private router: Router) {}

  handleLogin() {
    this.loggedIn ? alert('Logging Out...') : alert('Logging In...');
    this.loggedIn = !this.loggedIn;
  }

  handleSelect($event: Event) {
    console.log('Selected');
    this.router.navigateByUrl(($event.target as HTMLSelectElement).value);
  }
}
