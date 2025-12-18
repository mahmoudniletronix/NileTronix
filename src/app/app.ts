import { Component, signal } from '@angular/core';
import { LayoutComponent } from './Features/layout/layout.component';
import { MouseTrailComponent } from './Features/mouse-trail/mouse-trail.component';

@Component({
  selector: 'app-root',
  imports: [LayoutComponent, MouseTrailComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('niletrnix-portfolio');
}
