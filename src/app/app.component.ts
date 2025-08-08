import { ApplicationRef, ChangeDetectionStrategy, Component, ElementRef, inject, Input, NgZone, SimpleChanges, ViewContainerRef, HostBinding } from '@angular/core';
import { MyServiceService } from './my-service.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false
})
export class AppComponent
{
  private readonly element = inject(ElementRef);
  private zone = inject(NgZone);
  private app = inject(ApplicationRef);
  private vRef = inject(ViewContainerRef);

  service = inject(MyServiceService);

  constructor()
  {

  }

  private test = 0;

  ngDoCheck(): void
  {
    // this.cd.markForCheck();

    this.zone.runOutsideAngular(() =>
    {
      this.element.nativeElement.setAttribute('style', 'border: 3px solid red;');

      const p = this.element.nativeElement.querySelector(':first-child');
      if (this.test !== this.service.rootCount.count) p.setAttribute('style', 'font-weight: bold;');


      setTimeout(() =>
      {
        this.element.nativeElement.setAttribute('style', 'border: 3px solid transparent;');
        if (this.test !== this.service.rootCount.count) p.setAttribute('style', 'font-weight: normal;');

        this.test = this.service.rootCount.count;
      }, 3000);
    });
  }

  onClick(): void
  {
    // this.header = `root works ${++this.count}!`;

  }

  onMouseMove(): void { }

}
