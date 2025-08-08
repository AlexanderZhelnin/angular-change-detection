import { inject, Injectable, NgZone } from '@angular/core';
import { interval } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class MyServiceService
{
  private readonly zone = inject(NgZone);

  rootCount = { count: 0 };
  test1Count = { count: 0 };
  test2Count = { count: 0 };
  test3Count = { count: 0 };


  constructor()
  {
    this.zone.runOutsideAngular(() => setInterval(() => this.calc(), 3000));


  }

  calc()
  {
    this.rootCount.count = Math.floor(Math.random() * 10);
    this.test1Count.count = Math.floor(Math.random() * 10);
    this.test2Count.count = Math.floor(Math.random() * 10);
    this.test3Count.count = Math.floor(Math.random() * 10);
  }
}
