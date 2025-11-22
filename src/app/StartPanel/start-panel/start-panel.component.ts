import { AfterViewInit, Component, ElementRef, inject, isDevMode, OnDestroy, ViewChild } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-start-panel',
  imports: [],
  templateUrl: './start-panel.component.html',
  styleUrl: './start-panel.component.scss'
})
export class StartPanelComponent implements OnDestroy{

  audio:any;

  @ViewChild('myVideo', { static: true }) video!: ElementRef<HTMLVideoElement>;

  router = inject(Router);

  ngOnDestroy(): void {
    this.audio.pause();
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

  _router = inject(Router);

  startGame()
  {
    if(isDevMode())
    {
      this._router.navigate(["/game"],
        {
          queryParams:
          {
            after_game:true,
            dialog_id: 1
          }
        }
      )
    }
    else
    {
      this.router.navigate(["/game"])
    }
    
  }
}
