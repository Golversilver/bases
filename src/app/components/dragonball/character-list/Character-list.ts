import { Component, input } from '@angular/core';
import type { Character } from '../../../interfaces/character.interface'

@Component({
  selector: 'dragonball-character-list',
  templateUrl: './Character-list.html',
})
export class CharacterListComponent {
   
    characters = input.required<Character[]>();

    personajes = input.required<any[]>();

    lista = input.required<string>();
}
