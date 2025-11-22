import { AfterViewInit, Component, ElementRef, inject, OnDestroy, ViewChild } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-bad-ending',
  imports: [],
  templateUrl: './bad-ending.component.html',
  styleUrl: './bad-ending.component.scss'
})
export class BadEndingComponent implements OnDestroy {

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
    console.log("Koniec");

    this.router.navigate(["/game"])
  }
}