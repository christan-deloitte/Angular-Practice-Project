import { Component } from '@angular/core';
import { Counter } from '../counter';
import { Observable } from 'rxjs';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-simple-counter',
  imports: [CommonModule],
  templateUrl: './simple-counter.html',
  styleUrl: './simple-counter.css',
})
export class SimpleCounter {
  count = 0;
  count1$: Observable<number> | undefined;
  constructor(private counterService: Counter) {
    this.count1$ = this.counterService.count$;
  }

  increment() {
    this.count++;
  }

  decrement() {
    this.count--;
  }

  reset() {
    this.count = 0;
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
