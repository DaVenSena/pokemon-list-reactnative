import { PokemonService } from "@/services/PokemonService";
import { useInfiniteQuery, useQuery } from "@tanstack/react-query";

const pokemonService = new PokemonService();

// Query keys para React Query
export const pokemonKeys = {
  all: ['pokemon'] as const,
  lists: () => [...pokemonKeys.all, 'list'] as const,
  list: (limit: number, offset: number) => [...pokemonKeys.lists(), { limit, offset }] as const,
  details: () => [...pokemonKeys.all, 'detail'] as const,
  detail: (id: string | number) => [...pokemonKeys.details(), id] as const,
};

export function usePokemonListInfinite(limit: number = 20) {
  return useInfiniteQuery({
    queryKey: pokemonKeys.lists(),
    queryFn: async ({ pageParam = 0 }) => {
      const response = await pokemonService.getPokemonList(limit, pageParam);
      return response;
    },
    getNextPageParam: (lastPage, allPages) => {
      // Si la última página tiene menos elementos que el límite, no hay más páginas
      if (lastPage.results.length < limit) {
        return undefined;
      }
      // Retorna el offset para la siguiente página
      return allPages.length * limit;
    },
    initialPageParam: 0,
    staleTime: 1000 * 60 * 5, // 5 minutos
  });
}

export function usePokemonList(limit: number = 20, offset: number = 0) {
  return useQuery({
    queryKey: pokemonKeys.list(limit, offset),
    queryFn: () => pokemonService.getPokemonList(limit, offset),
    staleTime: 1000 * 60 * 5, // 5 minutos
  });
}

// export function usePokemon(idOrName: string | number) {
//   return useQuery({
//     queryKey: pokemonKeys.detail(idOrName),
//     queryFn: () => pokemonService.getPokemon(idOrName),
//     staleTime: 1000 * 60 * 10, // 10 minutos
//   });
// }
