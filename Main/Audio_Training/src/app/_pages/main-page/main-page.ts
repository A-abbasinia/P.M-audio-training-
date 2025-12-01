import { Component, HostListener } from '@angular/core';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-main-page',
  standalone: true, // اضافه شد
  templateUrl: './main-page.html',
  styleUrls: ['./main-page.css'],
  imports: [NgIf]
})
export class MainPage {

  showModal = false;
  currentAudio = '';
  showMindmap = false;

  openAudio(file: string) {
    this.currentAudio = 'assets/audio/' + file;
    this.showModal = true;

    // شروع خودکار پخش
    setTimeout(() => {
      const audioEl = document.querySelector('audio') as HTMLAudioElement | null;
      if (audioEl) audioEl.play().catch(() => {});
    }, 50);
  }

  closeAudio() {
    const audioEl = document.querySelector('audio') as HTMLAudioElement | null;
    if (audioEl) {
      audioEl.pause();
      audioEl.currentTime = 0;
    }
    this.showModal = false;
    this.currentAudio = '';
  }

  setPlaybackRate(event: Event) {
    const selectEl = event.target as HTMLSelectElement;
    const rate = parseFloat(selectEl.value);
    const audioEl = document.querySelector('audio') as HTMLAudioElement | null;
    if (audioEl && !isNaN(rate)) {
      audioEl.playbackRate = rate;
    }
  }


  openMindmap() {
    this.showMindmap = true;
  }

  closeMindmap() {
    this.showMindmap = false;
  }

  // 🎹 بستن مودال‌ها با Escape
  @HostListener('window:keydown', ['$event'])
  handleKeyDown(event: KeyboardEvent) {
    if (event.key === 'Escape') {
      if (this.showModal) this.closeAudio();
      if (this.showMindmap) this.closeMindmap();
    }
  }
}
