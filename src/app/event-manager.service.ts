import { Inject, Injectable, NgZone } from '@angular/core';
import { EVENT_MANAGER_PLUGINS, EventManager } from '@angular/platform-browser';


/** Менеджер событий с учётом зоны */
@Injectable()
export class OutZoneEventManager extends EventManager
{
  /**
   * Конструктор
   * @param plugins расширения
   * @param zone Зона
   */
  constructor(@Inject(EVENT_MANAGER_PLUGINS) plugins: any[], private zone: NgZone)
  {
    super(plugins, zone);
  }

  /**
   * Подписывание на событие
   * @param element Элемент
   * @param eventName Имя события
   * @param handler Функция обработчик события
   * @returns Результирующая функция
   */
  override addEventListener(element: HTMLElement, eventName: string, handler: Function): Function
  {
    if (eventName.endsWith('out-zone'))
    {
      eventName = eventName.split('.')[0];
      return this.zone.runOutsideAngular(() => super.addEventListener(element, eventName, handler));
    }

    function eventHandler(): void
    {
      console.log('OutZoneEventManager' , eventName)
      handler(...arguments);
    }

    return super.addEventListener(element, eventName, eventHandler);

    // return super.addEventListener(element, eventName, handler);
  }


}
