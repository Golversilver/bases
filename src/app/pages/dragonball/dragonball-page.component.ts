import { NgClass } from "@angular/common";
import { Component, computed, signal} from "@angular/core";


interface Character{
  id: number;
  name: string;
  power: number;
}

@Component({
  selector: 'dragonball-page',
  standalone: true,
  imports: [
    // NgClass
  ],
  templateUrl: './dragonball-page.component.html',
 
})

export class DragonballPageComponent{

name = signal("Gohan");
power = signal(100);

characters = signal<Character[]>([
  {id: 1, name:"Goku", power: 39001 },
  // {id: 2, name:"Vegeta", power: 38000},
  // {id: 3, name:"Krilin", power: 37000},
  // {id: 4, name:"Yamcha", power: 500},
]);

powerClasses = computed(()=>{
  return {
    "text-danger": true,
  };
});

AgregarPersonaje(){

   if(!this.name() || this.power() == null || this.power() <= 0){
      return;
   }

   const NuevoPersonaje: Character = {
    id: this.characters().length + 1,
    name: this.name(),
    power: this.power()
   };

   this.characters.update(
    (list) => [...list, NuevoPersonaje]
   );

   this.resetearCampos();
}

resetearCampos(){
  this.name.set("nombre");
  this.power.set(0);
}

}