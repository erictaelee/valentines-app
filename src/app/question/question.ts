import { Component, signal } from '@angular/core';
import { Router } from '@angular/router';
import { NgStyle } from '@angular/common';

@Component({
  selector: 'app-question',
  imports: [NgStyle],
  templateUrl: './question.html',
  styleUrl: './question.css',
})
export class Question {
  noStyle = signal<Record<string, string>>({});
  noText = signal('No');
  private noClickCount = 0;

  private readonly noTexts = [
    'No',
    'Are you sure?',
    'Really sure?',
    'Think again!',
    'Last chance!',
    'Surely not?',
    'You might regret this!',
    'Give it another thought!',
    'Are you crazy?!',
    'I dare you to click No!',
    'You are breaking my heart :(',
  ];

  constructor(private router: Router) {}

  moveNoButton() {
    const x = Math.random() * (window.innerWidth - 150);
    const y = Math.random() * (window.innerHeight - 60);

    this.noStyle.set({
      position: 'fixed',
      left: `${x}px`,
      top: `${y}px`,
    });

    this.noClickCount++;
    const textIndex = Math.min(this.noClickCount, this.noTexts.length - 1);
    this.noText.set(this.noTexts[textIndex]);
  }

  onYes() {
    this.router.navigate(['/celebration']);
  }
}
