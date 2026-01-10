import { Component, input } from '@angular/core';

@Component({
  selector: 'app-loading-component',
  imports: [],
  templateUrl: './loading-component.html',
  styleUrl: './loading-component.css',
})
export class LoadingComponent {
  // إمكانية تخصيص النص الظاهر تحت الـ Spinner
  message = input<string>('جاري التحميل...');
  // تحديد هل يغطي الشاشة بالكامل أم لا
  fullScreen = input<boolean>(true);
}
