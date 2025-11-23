import { Component, signal, WritableSignal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class AppComponent {
  public elapsedTime: WritableSignal<number> = signal(0); // in seconds
  taskName: string = '';
  isRunning: boolean = false;
  timerInterval: any;

  toggleTimer() {
    if (this.isRunning) {
      this.stopTimer();
    } else {
      this.startTimer();
    }
  }

  startTimer() {
    if (!this.taskName.trim()) {
      alert('Please enter a task name first!');
      return;
    }

    this.isRunning = true;
    this.timerInterval = setInterval(() => {
      this.elapsedTime.update(value => value + 1);;
    }, 1000);
  }

  stopTimer() {
    this.isRunning = false;
    clearInterval(this.timerInterval);
  }

  resetTimer() {
    this.stopTimer();
    this.elapsedTime.set(0);
    this.taskName = '';
  }

  formatTime(seconds: number): string {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const remainingSeconds = seconds % 60;

    const hDisplay = hours > 0 ? `${this.pad(hours)}:` : '';
    const mDisplay = `${this.pad(minutes)}:`;
    const sDisplay = `${this.pad(remainingSeconds)}`;

    return `${hDisplay}${mDisplay}${sDisplay}`;
  }

  private pad(val: number): string {
    return val < 10 ? `0${val}` : `${val}`;
  }
}
