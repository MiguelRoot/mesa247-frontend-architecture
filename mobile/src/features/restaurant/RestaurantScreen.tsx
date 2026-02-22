import { getRestaurant } from "@/src/api/restaurant/restaurant-api";
import { Restaurant } from "@/src/api/restaurant/types";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  Text,
  View,
} from "react-native";

export default function RestaurantScreen() {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadRestaurants = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getRestaurant({});
        setRestaurants(data);
      } catch {
        setError("No se pudo cargar la lista de restaurantes");
      } finally {
        setLoading(false);
      }
    };

    loadRestaurants();
  }, []);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
        <Text>Cargando restaurantes...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text>{error}</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={restaurants}
      keyExtractor={(item) => item.id}
      contentContainerStyle={{ padding: 16, gap: 12 }}
      ListHeaderComponent={
        <Text style={{ fontSize: 20, fontWeight: "700" }}>Restaurantes</Text>
      }
      ListEmptyComponent={<Text>No hay restaurantes disponibles.</Text>}
      renderItem={({ item }) => (
        <Pressable
          onPress={() => router.push(`/restaurant/${item.id}`)}
          style={{
            padding: 12,
            borderWidth: 1,
            borderColor: "#ddd",
            borderRadius: 8,
          }}
        >
          <Text style={{ fontSize: 16, fontWeight: "600" }}>{item.name}</Text>
          <Text>{item.description}</Text>
          <Text>⭐ {item.rating}</Text>
        </Pressable>
      )}
    />
  );
}
