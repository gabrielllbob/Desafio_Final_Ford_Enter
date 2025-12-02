import { Component, Input, OnInit, OnDestroy } from '@angular/core';

export interface CarouselItem {
  img: string;
  title: string;
  link: string;
}

@Component({
  selector: 'app-carousel',
  templateUrl: './carousel.component.html',
  styleUrls: ['./carousel.component.css']
})
export class CarouselComponent implements OnInit, OnDestroy {

  @Input() items: CarouselItem[] = [];

  currentIndex = 0;
  interval: any;
  isPaused = false; 

  ngOnInit() {
    if (this.items.length > 0) {
      this.start();
    }
  }

  ngOnDestroy() {
    clearInterval(this.interval);
  }

  start() {
    this.interval = setInterval(() => {
      if (!this.isPaused) {
        this.next(false); 
      }
    }, 5000);
  }

  next(resetInterval = true) {
    if (resetInterval) {
      this.resetInterval();
    }
    this.currentIndex = (this.currentIndex + 1) % this.items.length;
  }

  prev() {
    this.resetInterval();
    this.currentIndex = (this.currentIndex - 1 + this.items.length) % this.items.length;
  }

  resetInterval() {
    clearInterval(this.interval);
    this.start();
  }

  get currentItem(): CarouselItem {
    return this.items[this.currentIndex];
  }

  onMouseEnter() {
    this.isPaused = true;
  }

  onMouseLeave() {
    this.isPaused = false;
  }
}
