import { ChangeDetectionStrategy, ChangeDetectorRef, Component, ElementRef, EventEmitter, inject, NgZone, OnInit, Output } from '@angular/core';
import { MyServiceService } from '../my-service.service';

@Component({
  selector: 'app-test3',
  templateUrl: './test3.component.html',
  styleUrls: ['./test3.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false
})
export class Test3Component
{
  private readonly cd = inject(ChangeDetectorRef);
  private readonly element = inject(ElementRef);
  private readonly zone = inject(NgZone);
  service = inject(MyServiceService);

  @Output() tEvent = new EventEmitter();

  ngOnInit(): void
  {
     this.zone.runOutsideAngular(() => setInterval(() => this.zone.run(() => this.tEvent.emit()), 2000));
     // setInterval(() => this.tEvent.emit(), 2000);
    // setInterval(() => { }, 2000);
  }

  private test = 0;

  ngDoCheck(): void
  {
    // this.cd.markForCheck();

    // console.log('Test3Component.ngDoCheck');
    this.zone.runOutsideAngular(() =>
    {
      this.element.nativeElement.setAttribute('style', 'border: 3px solid red;');

      const p = this.element.nativeElement.querySelector(':first-child');
      if (this.test !== this.service.test3Count.count) p.setAttribute('style', 'font-weight: bold;');


      setTimeout(() =>
      {
        this.element.nativeElement.setAttribute('style', 'border: 3px solid transparent;');
        if (this.test !== this.service.test3Count.count) p.setAttribute('style', 'font-weight: normal;');

        this.test = this.service.test3Count.count;
      }, 3000);
    });
  }

  onClick(): void { }
  onMouseMove(): void { }


}
