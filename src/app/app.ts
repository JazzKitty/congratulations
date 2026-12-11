import { RouterOutlet } from '@angular/router';

import { Component, DestroyRef, PLATFORM_ID, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import confetti from 'canvas-confetti';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('congratulations');
  private platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);
  readonly ticks = signal(0);
  private timerId?: ReturnType<typeof setInterval>;
  private currentDelay = 1000;

  ngOnInit(){
    if (!isPlatformBrowser(this.platformId)) return;

    const intervalMs = 0; // Every 5 seconds
    this.startTimer(intervalMs);

    // Clean up automatically when the component is destroyed
    this.destroyRef.onDestroy(() => clearInterval(this.timerId));
  }

  startTimer(ms: number): void {
    // Clear any existing timer before starting a new one
    if (this.timerId) {
      clearInterval(this.timerId);
    }

    this.currentDelay = ms;
    this.timerId = setInterval(() => {
      // Put your repeating logic here
      confetti({
        particleCount: Math.random() *1200,
        spread: 360,
        gravity:0.6,
        shapes: ['star'],
        startVelocity: 30+ Math.random() * 45,
        origin: { x: Math.random(), y: Math.random() },
      });
      this.startTimer(Math.random() *2000.0)
    }, this.currentDelay);
  }
}
