import { Injectable, signal } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Counter {
  count = new BehaviorSubject<number>(0);
  count$ = this.count.asObservable();

  increment() {
    this.count.next(this.count.value + 1);
  }
  decrement() {
    this.count.next(this.count.value - 1);
  }
  resetCounter() {
    return this.count.next(0);
  }
}
