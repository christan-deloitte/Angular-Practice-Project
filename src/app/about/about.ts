import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Counter } from '../counter';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-about',
  imports: [CommonModule],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  count1$: Observable<number> | undefined;
  constructor(private counterService: Counter) {
    this.count1$ = this.counterService.count$;
  }
  inc() {
    this.counterService.increment();
  }
  dec() {
    this.counterService.decrement();
  }
  resetAll() {
    this.counterService.resetCounter();
  }
}
