import { Component, EventEmitter, inject } from '@angular/core';
import { SelectOptionComponent } from "../select-option/select-option.component";
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-game',
  imports: [SelectOptionComponent],
  templateUrl: './game.component.html',
  styleUrl: './game.component.scss'
})
export class GameComponent {

  selectedOption:EventEmitter<number> = new EventEmitter<number>();

  startPlaying:EventEmitter<void> = new EventEmitter<void>();

  stopPlaying:EventEmitter<void> = new EventEmitter<void>();

  _route = inject(ActivatedRoute);
  _router = inject(Router);

  ngAfterViewInit(): void {
    setTimeout(()=>{
      const dialog = this._route.snapshot.queryParamMap.get("dialog_id");

      if(dialog == null)
      {
        setTimeout(()=>{
          this.load(1);
        })

        this.selectedOption.subscribe((e)=>{
          

          this.load(e);

          this.shoudSelectOption = false;
        })
        
      }
      else
      {
        const startFromId = Number.parseInt(dialog);

        setTimeout(()=>{
          this.load(startFromId);
        })

        this.selectedOption.subscribe((e)=>{

          this.load(e);

          this.shoudSelectOption = false;
        })
        
      }
    })
    
  }

  loadCurrentQuestion(id:number) 
  {
    this.currentQuestion = this.allDialog.filter(e=>e.id == id)[0];
  }

  load(id:number)
  {
    const ids = this.allDialog.filter(e=>e.id == id)[0].next_steps_ids;

    this.currentOptions = ids; 

    this.loadCurrentQuestion(id);
    
    const afterGame = this._route.snapshot.queryParamMap.get("after_game");

    if(this.currentQuestion.game_before)
    {
      if(afterGame == null)
      {
        this._router.navigate(["/mini-game"],
          {
            queryParams:
            {
              open_dialog_id:this.currentQuestion.id
            }
          }
        )
      }
      else
      {
        this._router.navigate(["/game"]);
      }
    }
    else
    {
      this._router.navigate(["/game"]);
    }

    
    
  }

  currentQuestion:dialogData = 
  {
    id:-1,
    title:"",
    full_text:"",
    next_steps_ids:[],
    video_url:"" ,
    game_before:false,
    is_ending:false,
    is_good_ending:false
  }

  currentOptions:nextStemData[] = [];

  allDialog: dialogData[] = 
  [
    {
      id: 1,
      title: "Zaprogramuj urządzenie",
      full_text: "test",
      next_steps_ids: [
        { next_step_id: 2, title: "DO DZIEŁA!" }
      ],
      video_url:"/videos/001.mp4",
      game_before:false,
      is_ending:false,
      is_good_ending:false
    },
    {
      id: 2,
      title: "CO ZROBIĆ",
      full_text: "test",
      next_steps_ids: [
        { next_step_id: 3, title: "UCIEKAM!!!" },
        { next_step_id: 4, title: "WOLĘ NIE RYZYKOWAĆ" }
      ],
      video_url:"/videos/002.mp4",
      game_before:true,
      is_ending:false,
      is_good_ending:false
    },
    {
      id: 3,
      title: "",
      full_text: "test",
      next_steps_ids: [],
      video_url:"/videos/003.mp4",
      game_before:false,
      is_ending:true,
      is_good_ending:false
    },
    {
      id: 4,
      title: "CO ZROBIĆ",
      full_text: "CO ZROBIĆ",
      next_steps_ids: [
        { next_step_id: 5, title: "UCIEKAM!!!" },
        { next_step_id: 6, title: "WOLĘ NIE RYZYKOWAĆ" }
      ],
      video_url:"/videos/004.mp4",
      game_before:false,
      is_ending:false,
      is_good_ending:false
    },
    {
      id: 5,
      title: "POWRÓT DO PRZ*SZŁOŚCI",
      full_text: "POWRÓT DO PRZ*SZŁOŚCI",
      next_steps_ids: [
        { next_step_id: 7, title: "PRZYSZŁOŚCI" },
        { next_step_id: 1, title: "PRZESZŁOŚCI" }
      ],
      video_url:"/videos/005.mp4",
      game_before:false,
      is_ending:false,
      is_good_ending:false
    },
    {
      id: 7,
      title: "",
      full_text: "",
      next_steps_ids: [],
      video_url:"/videos/007.mp4",
      game_before:false,
      is_ending:true,
      is_good_ending:true
    },
    {
      id: 6,
      title: "CZY CHCESZ WSPÓŁPRACOWAĆ Z GANGSTERAMI",
      full_text: "",
      next_steps_ids: [
        { next_step_id: 9, title: "TAK" },
        { next_step_id: 12, title: "NIE" }
      ],
      video_url:"/videos/008.mp4",
      game_before:false,
      is_ending:false,
      is_good_ending:false
    },
    {
      id: 9,
      title: "PRZEŁAM BARIĘRĘ SERWERA",
      full_text: "",
      next_steps_ids: [
        { next_step_id: 11, title: "ROZPOCZNIJ" },
      ],
      video_url:"/videos/009.mp4",
      game_before:false,
      is_ending:false,
      is_good_ending:false
    },
    {
      id: 11,
      title: "POWRÓT DO PRZ*SZŁOŚCI",
      full_text: "POWRÓT DO PRZ*SZŁOŚCI",
      next_steps_ids: [
        { next_step_id: 13, title: "PRZYSZŁOŚCI" },
        { next_step_id: 1, title: "PRZESZŁOŚCI" }
      ],
      video_url:"/videos/010.mp4",
      game_before:true,
      is_ending:false,
      is_good_ending:false
    },
    {
      id: 12,
      title: "",
      full_text: "",
      next_steps_ids: [],
      video_url:"/videos/012.mp4",
      game_before:false,
      is_ending:true,
      is_good_ending:false
    },
    {
      id: 13,
      title: "",
      full_text: "",
      next_steps_ids: [],
      video_url:"/videos/011.mp4",
      game_before:false,
      is_ending:true,
      is_good_ending:true
    }
  ];

  shoudSelectOption = false;

  onMetadataLoaded(video: HTMLVideoElement): void {
    setTimeout(()=>{
      if(this.currentQuestion.is_ending)
      {
        if(this.currentQuestion.is_good_ending)
        {
          this._router.navigate(["/win"]);
        }
        else
        {
          this._router.navigate(["/lose"]);
        }
      }
      else
      {
        this.shoudSelectOption = true;
      }
    }, (video.duration * 1000))

    //Jak czas minie - zatrzumuje się i efekt się dzieje 
  }
}

export interface dialogData
{
  id:number;
  title:string;
  full_text:string;
  next_steps_ids:nextStemData[];
  video_url:string;
  game_before:boolean;
  is_ending:boolean;
  is_good_ending:boolean;
}

export interface nextStemData
{
  next_step_id:number;
  title:string;
  
}
