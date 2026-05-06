import { UpperCasePipe } from "@angular/common";
import { Component, signal, computed } from "@angular/core";



@Component({
  selector: 'app-hero-page',
  templateUrl: './hero-page.component.html',
  standalone: true,
  imports: [UpperCasePipe],
})

export class HeroPageComponent{

        name = signal('Ironman');
        age = signal(45);

        heroDescription = computed(()=>{
            const description = `${this.name()} - ${this.age()}`;
            return description;
        })  
        
        
        getHeroDescription(){
            let Concatenacion =this.name() + ' tiene ' + this.age() + ' años';
            return Concatenacion;
        }
        
        changeHero(){
            this.name.set('Spider-Man');
            this.age.set(25);
        }
        
        resetForm(){
            this.name.set('Ironman');
            this.age.set(45);
        }

           ChangeAge(){
              this.age.set(50)
           }
}