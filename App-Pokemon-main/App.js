import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View, FlatList, SafeAreaView } from "react-native";
import { useState, useEffect } from "react";

const COLORS = [
  "#ef4444",
  "#f59e0b",
  "#10b981",
  "#3b82f6",
  "#8b5cf6",
  "#ec4899",
  "#14b8a6",
  "#facc15",
  "#6366f1",
  "#22d3ee",
];

export default function App() {
  const [pokemonList, setPokemonList] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          "https://pokeapi.co/api/v2/pokemon?limit=10&offset=0"
        );
        const data = await response.json();
        const listWithColors = data.results.map((p) => ({
          ...p,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
        }));
        setPokemonList(listWithColors);
      } catch (error) {
        console.error(error);
      }
    };
    fetchData();
  }, []);

  const Item = ({ name, color }) => (
    <View style={[styles.card, { backgroundColor: color }]}>
      <Text style={styles.name}>
        {name.charAt(0).toUpperCase() + name.slice(1)}
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      <Text style={styles.header}>Pokémon</Text>
      <FlatList
        data={pokemonList}
        renderItem={({ item }) => <Item name={item.name} color={item.color} />}
        keyExtractor={(item, index) => index.toString()}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1e293b",
    paddingTop: StatusBar.currentHeight || 0,
  },
  header: {
    fontSize: 28,
    color: "#ffffff",
    textAlign: "center",
    fontWeight: "700",
    marginVertical: 20,
  },
  card: {
    marginHorizontal: 20,
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: "center",
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
  },
  name: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#fff",
  },
});
