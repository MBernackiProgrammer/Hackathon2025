import { AfterViewInit, Component, ElementRef, inject, OnDestroy, ViewChild } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-good-ending',
  imports: [],
  templateUrl: './good-ending.component.html',
  styleUrl: './good-ending.component.scss'
})
export class GoodEndingComponent implements OnDestroy {


  audio:any;

  @ViewChild('myVideo', { static: true }) video!: ElementRef<HTMLVideoElement>;

  router = inject(Router);

  ngOnDestroy(): void {
    if(this.audio != null)
    {
 this.audio.pause();
    }
  }

  wasInteraact = false;

  launchInteract()
  {
    this.wasInteraact = true;

     this.audio = new Audio();
    this.audio.src = 'muzyka.mp3';
    this.audio.load();
    this.audio.play();

    const vid = this.video.nativeElement;
    vid.muted = true;   // konieczne dla autoplay bez kliknięcia
    vid.play().catch(err => console.warn('Autoplay blocked:', err));
  }

  startGame()
  {
    this.router.navigate(["/game"])
  }
}