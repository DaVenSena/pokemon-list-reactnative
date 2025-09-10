import { PokemonListResponse } from "@/types/pokemon";
import { ApiService } from "./ApiService";

export class PokemonService {
  private api: ApiService;

  constructor() {
    this.api = new ApiService("https://pokeapi.co/api/v2");
  }

  async getPokemonList(limit: number = 20, offset: number = 0): Promise<PokemonListResponse> {
    return this.api.get<PokemonListResponse>(`/pokemon?limit=${limit}&offset=${offset}`);
  }
}