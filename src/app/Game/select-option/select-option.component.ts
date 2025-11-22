import { AfterViewInit, Component, EventEmitter, Input } from '@angular/core';
import { dialogData } from '../game/game.component';

@Component({
  selector: 'app-select-option',
  imports: [],
  templateUrl: './select-option.component.html',
  styleUrl: './select-option.component.scss'
})
export class SelectOptionComponent implements AfterViewInit {
  @Input("dialogData") dialogData:dialogData = 
  {
    id:0,
    title:"",
    full_text:"",
    next_steps_ids:[],
    video_url:"",
    game_before:false,
    is_ending:false,
    is_good_ending:false
  }

  @Input("selectedOption") selectedOption:EventEmitter<number> = new EventEmitter<number>();

  @Input("startPlaying") startPlaying:EventEmitter<void> = new EventEmitter<void>();

  @Input("stopPlaying") stopPlaying:EventEmitter<void> = new EventEmitter<void>();

  ngAfterViewInit(): void {
    const audio = new Audio();
    audio.src = 'muzyka.mp3';
    audio.load();
    

    this.startPlaying.subscribe(()=>{
      audio.load();
      audio.play();
    })

    this.stopPlaying.subscribe(()=>{
      audio.pause();
    })
  }
}
