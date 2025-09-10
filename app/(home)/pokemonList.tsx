import GridView from "@/components/GridView";
import { usePokemonListInfinite } from "@/hooks/usePokemonQueries";
import { Pokemon } from "@/types/pokemon";
import { useMemo } from "react";
import { ActivityIndicator, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

export default function PokemonListPage() {
  const {
    data,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    refetch,
  } = usePokemonListInfinite(20);

  const mappedPokeList: Pokemon[] = useMemo(() => {
    if (!data?.pages) return [];

    return data.pages.flatMap((page) =>
      page.results.map((pokemon) => {
        const id = Number.parseInt(pokemon.url.split("/")[6]);
        const imageUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;
        const { name } = pokemon;
        return { id, name, image: imageUrl };
      })
    );
  }, [data]);

  const handleLoadMore = () => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  };

  if (isLoading) {
    return (
      <SafeAreaProvider>
        <SafeAreaView
          style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
        >
          <ActivityIndicator size="large" />
          <Text>Cargando Pokémon...</Text>
        </SafeAreaView>
      </SafeAreaProvider>
    );
  }

  if (error) {
    return (
      <SafeAreaProvider>
        <SafeAreaView
          style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
        >
          <Text>Error al cargar los Pokémon</Text>
          <TouchableOpacity
            onPress={() => refetch()}
            style={{
              marginTop: 10,
              padding: 10,
              backgroundColor: "#007AFF",
              borderRadius: 5,
            }}
          >
            <Text style={{ color: "white" }}>Reintentar</Text>
          </TouchableOpacity>
        </SafeAreaView>
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1 }}>
        <GridView
          data={mappedPokeList}
          onItemPress={(value) => {}}
          onEndReached={handleLoadMore}
          ListFooterComponent={() =>
            isFetchingNextPage ? (
              <View style={{ padding: 20, alignItems: "center" }}>
                <ActivityIndicator />
                <Text>Cargando más Pokémon...</Text>
              </View>
            ) : null
          }
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
