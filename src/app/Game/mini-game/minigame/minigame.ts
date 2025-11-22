import { AsyncPipe } from '@angular/common';
import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { map, Observable, takeWhile, timer } from 'rxjs';

@Component({
  selector: 'app-minigame',
  imports: [AsyncPipe],
  templateUrl: './minigame.html',
  styleUrl: './minigame.scss',
})
export class Minigame{

  pula:string[] = [];

  ile_seq=2;
  ile_w_seq = 3;

  sekwencje:number[][][] = [];

  @ViewChild('stripe') stripe!:ElementRef;

  start_game(){
    this.pula = [];
    this.sekwencje = [];
    this.sekwence_wykonane = [];
    this.completed_task = false;

    this.pula = this.generateLetterNumberPairs(25);

    let i = 0;
    let j =0;
    while(i < this.ile_seq){
      let lista = []
      j = 0;
      while(j < this.ile_w_seq){
        lista.push([i,Math.floor(Math.random() * 25)]);
        j++;
      }
      this.sekwencje.push(lista);
      this.sekwence_wykonane.push(0);
      i++;
    }



  }

  completed_task = false;
  
  reset_timer(){
    this.countdown = timer(0, 1000).pipe(
      map(elapsed => 30 - elapsed),
      takeWhile(value => value >= 0)
    );

    this.countdown.subscribe(value => {
      this.stripe.nativeElement.style.width = (value/30*100).toString()+"%";
      console.log((value/30).toString()+"%")
      if (value === 0 && !this.completed_task) {
        this.onTimerFinished();
      }
    });
  }

  countdown:Observable<number> = new Observable<number>();


  onTimerFinished() {
    alert("Przegrałeś !!!");
    this.reset_timer();
    this.start_game();
    // tutaj wykonaj co chcesz — np. przejście do kolejnej strony, wywołanie API itp.
  }






  constructor(){
    this.reset_timer();
    this.start_game();
  }

  generateLetterNumberPairs(count: number): string[] {
    const result: string[] = [];
    const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

    for (let i = 0; i < count; i++) {
      const letter = letters[Math.floor(Math.random() * letters.length)];
      const number = Math.floor(Math.random() * 10); // 0–9
      result.push(`${letter}${number}`);
    }

    return result;
  }


  sekwence_wykonane:number[] = []

  clickCode(code:string){
    let i = 0;
    while(i < this.ile_seq){

      if(this.sekwence_wykonane[i]>=this.ile_w_seq){
        i++;
        continue;
      }

      if(this.pula[this.sekwencje[i][Math.min(this.sekwence_wykonane[i],this.ile_w_seq-1)][1]] == code){
        
        this.sekwence_wykonane[i]++
        break;
      }

      i++;
    }

    console.log(this.sekwence_wykonane)
    if(this.sekwence_wykonane.every(sq => sq==this.ile_w_seq)){
      this.completed_task = true;

      alert("Wygrałeś!!");
      this.reset_timer();
      this.start_game();
    }
  }

}
