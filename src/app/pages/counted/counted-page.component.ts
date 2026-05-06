import { Component, signal } from "@angular/core";


@Component({
  selector: 'app-counter-page',
  templateUrl: './counted-page.component.html'
})

export class CounterPageComponent{

    counter = 0;
    counterSignal = signal(10);

    incrementar(value: number){
        this.counter += value;
        this.counterSignal.update((current) => current + value);
    }

    quitar(value: number){
        this.counter -= value;
    }

    resetear(){
        this.counter = 0;
        this.counterSignal.set(0);
    }

}