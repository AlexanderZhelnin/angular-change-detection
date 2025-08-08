import { ChangeDetectionStrategy, ChangeDetectorRef, Component, ElementRef, HostBinding, HostListener, inject, NgZone, OnInit } from '@angular/core';
import { MyServiceService } from '../my-service.service';

@Component({
  selector: 'app-test1',
  templateUrl: './test1.component.html',
  styleUrls: ['./test1.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false
})
export class Test1Component
{
  private readonly cd = inject(ChangeDetectorRef);
  private readonly element = inject(ElementRef);
  private readonly zone = inject(NgZone);
  service = inject(MyServiceService);
  private test = 0;

  ngDoCheck(): void
  {
    // this.cd.markForCheck();

    // console.log('Test1Component.ngDoCheck');
    this.zone.runOutsideAngular(() =>
    {
      this.element.nativeElement.setAttribute('style', 'border: 3px solid red;');

      const p = this.element.nativeElement.querySelector(':first-child');
      if (this.test !== this.service.test1Count.count) p.setAttribute('style', 'font-weight: bold;');


      setTimeout(() =>
      {
        this.element.nativeElement.setAttribute('style', 'border: 3px solid transparent;');
        if (this.test !== this.service.test1Count.count) p.setAttribute('style', 'font-weight: normal;');

        this.test = this.service.test1Count.count;
      }, 3000);
    });
  }

  onClick(): void { }

  onTEvent(): void
  {
    console.log('onTEvent');
  }
}
