import { Component, OnInit, OnDestroy, signal } from '@angular/core';

@Component({
  selector: 'app-celebration',
  templateUrl: './celebration.html',
  styleUrl: './celebration.css',
})
export class Celebration implements OnInit, OnDestroy {
  private audio: HTMLAudioElement | null = null;
  currentPhoto = signal(0);
  hearts: { id: number; left: string; delay: string; size: string }[] = [];

  // Add your photo filenames here
  photos: string[] = [
    'photos/photo1.jpg',
    'photos/photo2.jpg',
    'photos/photo3.jpg',
  ];

  ngOnInit() {
    this.audio = new Audio('music.mp3');
    this.audio.loop = true;
    this.audio.volume = 0.5;
    this.audio.play().catch(() => {
      // Autoplay may be blocked, user interaction will start it
    });

    // Generate floating hearts
    for (let i = 0; i < 20; i++) {
      this.hearts.push({
        id: i,
        left: `${Math.random() * 100}%`,
        delay: `${Math.random() * 5}s`,
        size: `${1 + Math.random() * 2}rem`,
      });
    }
  }

  ngOnDestroy() {
    if (this.audio) {
      this.audio.pause();
      this.audio = null;
    }
  }

  prevPhoto() {
    const current = this.currentPhoto();
    this.currentPhoto.set(current === 0 ? this.photos.length - 1 : current - 1);
  }

  nextPhoto() {
    const current = this.currentPhoto();
    this.currentPhoto.set(current === this.photos.length - 1 ? 0 : current + 1);
  }
}
