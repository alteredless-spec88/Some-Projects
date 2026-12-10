import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Toast {
  message = signal<string | null>(null);

  show(message: string, duration = 2500): void {
    this.message.set(message);

    setTimeout(() => {
      this.message.set(null);
    }, duration);
  }
}