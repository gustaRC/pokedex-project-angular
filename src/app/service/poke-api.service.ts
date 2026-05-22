import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class PokeApiService {

  private url: string = 'https://pokeapi.co/api/v2/pokemon/?offset=0&limit=100'

  constructor(private http: HttpClient) { }

  get apiListAllPokemons(): Observable<any> {
    //  NOME + URL DOS DADOS
    return this.http.get<any>(this.url).pipe(
      tap( res => {res.results.forEach( (resPokemon: any) => {
        tap( res => res),
        //  OUTRA CHAMADA PELA URL DO POKEMON, SE ESCREVENDO ADICIONANDO O STATUS AO res
        this. apiGetPokemon(resPokemon.url).subscribe(res => resPokemon.status = res)
      })})
      )
    }

    apiGetPokemon( url: string): Observable<any> {
      return this.http.get<any>(url).pipe(
        res => res
      )
    }


}
