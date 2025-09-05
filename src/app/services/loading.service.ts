
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class LoadingService {
  private counter = 0;
  private loadingSub = new BehaviorSubject<boolean>(false);
  loading$ = this.loadingSub.asObservable();

  start() {
    this.counter++;
    if (this.counter === 1) this.loadingSub.next(true);
  }

  stop() {
    if (this.counter > 0) this.counter--;
    if (this.counter === 0) this.loadingSub.next(false);
  }
}
