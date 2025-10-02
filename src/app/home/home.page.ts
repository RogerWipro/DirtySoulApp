import { Component } from '@angular/core';
import { Route, Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {
  constructor(private router: Router) {}

  criarRepertorio() {
    this.router.navigate(['lista']);
  }

  criarShow() {
    this.router.navigate(['shows']);
  }
}
