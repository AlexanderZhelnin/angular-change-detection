import { NgModule } from '@angular/core';
import { BrowserModule, EventManager } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { Test1Component } from './test1/test1.component';
import { Test2Component } from './test2/test2.component';
import { Test3Component } from './test3/test3.component';
import { OutZoneEventManager } from './event-manager.service';

@NgModule({
  declarations: [
    AppComponent,
    Test1Component,
    Test2Component,
    Test3Component
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
  ],
  providers: [
    { provide: EventManager, useClass: OutZoneEventManager },
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
