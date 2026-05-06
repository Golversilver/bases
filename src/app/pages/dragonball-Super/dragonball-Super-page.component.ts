import { NgClass } from "@angular/common";
import { Component, computed, inject, signal} from "@angular/core";
import { CharacterListComponent } from "../../components/dragonball/character-list/Character-list";
import { FormComponent } from "../../components/dragonball/form/Form";
import type { Character } from '../../interfaces/character.interface'
import { DragonBallService } from "../../services/dragonball";


@Component({
  selector: 'dragonball-Super-page',
  standalone: true,
  imports: [CharacterListComponent, FormComponent],
  templateUrl: './dragonball-Super-page.component.html',
 
})

export class DragonballSuperPageComponent{

 public dragonballService = inject(DragonBallService)

personajes = [
  {id: 1, name:"Juan", power: 39001 },
  {id: 2, name:"Maunuel", power: 38000}
];

// powerClasses = computed(()=>{
//   return {
//     "text-danger": true,
//   };
// });


}