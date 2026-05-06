import { Component, input, output, signal } from '@angular/core';
import type { Character } from '../../../interfaces/character.interface'

@Component({
  selector: 'dragonball-form',
  templateUrl: './Form.html',
})
export class FormComponent {
   

    name = signal("picolon");
    power = signal(1);

    

AgregarPersonaje(){

    if(!this.name() || this.power() == null || this.power() <= 0){
        return;
      }

    const NuevoPersonaje: Character = {
      id: 1,
      name: this.name(), 
      power: this.power()
    };

    //console.log(NuevoPersonaje);

      this.newCharacter.emit(NuevoPersonaje);

      this.resetearCampos();

    }

    resetearCampos(){
      this.name.set("nombre");
      this.power.set(0);
    }

    newCharacter = output<Character>();
}
