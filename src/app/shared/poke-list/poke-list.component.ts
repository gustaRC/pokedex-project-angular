import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { error } from 'console';
import { PokeApiService } from 'src/app/service/poke-api.service';

@Component({
  selector: 'poke-list',
  templateUrl: './poke-list.component.html',
  styleUrls: ['./poke-list.component.scss']
})
export class PokeListComponent implements OnInit {

  private setAllPokemons: any
  //ARRAY Q SERA MOSTRADO!
  getAllPokemons: any
  apiError: boolean = false

  constructor(private pokeApiService: PokeApiService) { }

  ngOnInit(): void {
    this.pokeApiService.apiListAllPokemons.subscribe(
      res =>  {
        //SET = POKEMONS+URLs+STATUS
        this.setAllPokemons = res.results;
        //GET = SET = POKEMONS+URLs+STATUS
        this.getAllPokemons = this.setAllPokemons;
      }, error => {
        this.apiError = true
      }
    );
  }

  getSearch(value: string) {
    //FILTER =
    let filter = this.setAllPokemons.filter( (res: any) => {
      return !res.name.indexOf(value.toLowerCase())
    })

    this.getAllPokemons = filter;
  }
}

