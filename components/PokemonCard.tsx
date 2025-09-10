import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface PokemonCardProps {
  id: number;
  name?: string;
  image?: string;
  onPress?: () => void;
}

export default function PokemonCard({
  id,
  name = "Pokemon",
  onPress,
  image,
}: PokemonCardProps) {
  const imageUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: image ?? imageUrl }}
          style={styles.image}
          resizeMode="contain"
        />
      </View>

      <View style={styles.content}>
        <Text style={styles.idText}>#{id.toString().padStart(3, "0")}</Text>
        <Text style={styles.nameText}>{name}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    margin: 8,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    minHeight: 120,
  },
  imageContainer: {
    alignItems: "center",
    marginBottom: 12,
  },
  image: {
    width: 80,
    height: 80,
  },
  content: {
    alignItems: "center",
  },
  idText: {
    fontSize: 12,
    color: "#666",
    marginBottom: 4,
  },
  nameText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
    textTransform: "capitalize",
  },
});
