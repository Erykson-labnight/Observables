import { Component, DestroyRef, effect, inject, OnInit, signal } from '@angular/core';
import { interval, map, Observable } from 'rxjs';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html'
})
export class AppComponent implements OnInit {
  clickedButton= signal(0);
  clickedButton$= toObservable(this.clickedButton)
  interval$= interval(1000);
  intervalSignal= toSignal(this.interval$, {initialValue: 0})
  private destroyRef= inject(DestroyRef)
  customInterval$= new Observable((subscriber)=> {
    let timesExe= 0;
    const interval= setInterval(()=> {
      if(timesExe > 3){
        clearInterval(interval)
        subscriber.complete();
        return;
      }
      console.log('Emitting New Values...')
      subscriber.next({message: 'New Values'})
      timesExe++;
    }, 2000)
  })

  constructor(){
    /*effect(()=> {
      console.log(`Clicked button ${this.clickedButton()} times!`)
    })*/
    //toObservable(this.clickedButton)
  }
  ngOnInit(): void {
      /*const subscription= interval(1000).pipe(
        map((val)=> val *2)
      ).subscribe({
        next: (val) => console.log(val),
      });
    
    this.destroyRef.onDestroy(()=>{
      subscription.unsubscribe();
    })*/
    this.customInterval$.subscribe({
      next: (val) => console.log(val)
    })
    const subscription= this.clickedButton$.subscribe({
      next: (val) => console.log(`Clicked button ${this.clickedButton()} times!`),
      complete: () => console.log('COMPLETED!')
    });
    this.destroyRef.onDestroy(()=>{
      subscription.unsubscribe();
    })
  }

  onClicked(){
    this.clickedButton.update(prevCount => prevCount + 1)
  }
}
