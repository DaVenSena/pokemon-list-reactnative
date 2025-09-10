import { Pokemon } from "@/types/pokemon";
import React from "react";
import {
  Dimensions,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
} from "react-native";

const GridView: React.FC<GridViewProps> = ({
  data,
  numColumn = 2,
  onItemPress,
  onEndReached,
  ListFooterComponent,
}) => {
  const renderItem = ({ item }: { item: Pokemon }) => {
    const itemWidth = (width - 30 - (numColumn - 1) * 10) / numColumn;

    return (
      <TouchableOpacity
        style={[styles.gridItem, { width: itemWidth }]}
        onPress={() => onItemPress?.(item)}
      >
        <Image source={{ uri: item.image }} style={styles.pokemonImage} />
        <Text style={styles.pokemonName}>{item.name}</Text>
      </TouchableOpacity>
    );
  };

  const keyExtractor = (item: Pokemon) => item.id.toString();

  return (
    <FlatList
      data={data}
      renderItem={renderItem}
      keyExtractor={keyExtractor}
      numColumns={numColumn}
      contentContainerStyle={styles.container}
      columnWrapperStyle={numColumn > 1 ? styles.row : undefined}
      showsVerticalScrollIndicator={false}
      onEndReached={onEndReached}
      onEndReachedThreshold={0.1}
      ListFooterComponent={ListFooterComponent}
    />
  );
};

const { width } = Dimensions.get("window");

interface GridViewProps {
  data: Pokemon[];
  numColumn?: number;
  onItemPress?: (item: Pokemon) => void;
  onEndReached?: () => void;
  ListFooterComponent?: React.ComponentType<any> | React.ReactElement | null;
}

const styles = StyleSheet.create({
  title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
    color: "#333",
  },
  container: {
    padding: 15,
  },
  row: {
    justifyContent: "space-between",
    marginBottom: 10,
  },
  gridItem: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 15,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  pokemonImage: {
    width: 80,
    height: 80,
    marginBottom: 8,
  },
  pokemonName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    textTransform: "capitalize",
    textAlign: "center",
  },
});

export default GridView;
