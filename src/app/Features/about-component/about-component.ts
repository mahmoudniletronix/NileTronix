import { Component, OnInit, ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-about-component',
  imports: [],
  templateUrl: './about-component.html',
  styleUrl: './about-component.css',
})
export class AboutComponent implements OnInit {
  years: number = 0;
  clients: number = 0;
  partners: number = 0;
  projects: number = 0;

  constructor(private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.animateCounters();
  }

  animateCounters() {
    this.startCounter('years', 10, 2000);
    this.startCounter('clients', 50, 2000);
    this.startCounter('partners', 15, 2000);
    this.startCounter('projects', 120, 2000);
  }

  startCounter(
    property: 'years' | 'clients' | 'partners' | 'projects',
    endValue: number,
    duration: number
  ) {
    const steps = 60;
    const stepDuration = duration / steps;
    const increment = endValue / steps;
    let currentCount = 0;

    const interval = setInterval(() => {
      currentCount += increment;
      if (currentCount >= endValue) {
        this[property] = endValue;
        clearInterval(interval);
      } else {
        this[property] = Math.floor(currentCount);
      }
      this.cdr.detectChanges(); // Mandatory for some change detection cases
    }, stepDuration);
  }
}
