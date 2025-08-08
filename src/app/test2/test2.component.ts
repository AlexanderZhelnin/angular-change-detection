import { ChangeDetectionStrategy, ChangeDetectorRef, Component, ElementRef, inject, NgZone, OnInit } from '@angular/core';
import { MyServiceService } from '../my-service.service';

@Component({
  selector: 'app-test2',
  templateUrl: './test2.component.html',
  styleUrls: ['./test2.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false
})
export class Test2Component
{
  private readonly cd = inject(ChangeDetectorRef);
  private readonly element = inject(ElementRef);
  private readonly zone = inject(NgZone);

  service = inject(MyServiceService);

  private test = 0;

  ngDoCheck(): void
  {
    // this.cd.markForCheck();

    // console.log('Test2Component.ngDoCheck');

    this.zone.runOutsideAngular(() =>
    {
      this.element.nativeElement.setAttribute('style', 'border: 3px solid red;');

      const p = this.element.nativeElement.querySelector(':first-child');
      if (this.test !== this.service.test2Count.count) p.setAttribute('style', 'font-weight: bold;');


      setTimeout(() =>
      {
        this.element.nativeElement.setAttribute('style', 'border: 3px solid transparent;');
        if (this.test !== this.service.test2Count.count) p.setAttribute('style', 'font-weight: normal;');

        this.test = this.service.test2Count.count;
      }, 3000);
    });
  }

  onClick(): void { }
}
