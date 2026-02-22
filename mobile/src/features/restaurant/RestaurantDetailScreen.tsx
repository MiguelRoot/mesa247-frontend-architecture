import { getRestaurantById } from "@/src/api/restaurant/restaurant-api";
import { Restaurant } from "@/src/api/restaurant/types";
import { useEffect, useState } from "react";
import { ActivityIndicator, Text, View } from "react-native";

export default function RestaurantDetailScreen({ id }: { id: string }) {
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadRestaurant = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getRestaurantById(id);
        setRestaurant(data);
      } catch {
        setError("No se pudo cargar el detalle del restaurante");
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      loadRestaurant();
    }
  }, [id]);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
        <Text>Cargando detalle...</Text>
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

  if (!restaurant) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text>Restaurante no encontrado.</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, padding: 16, gap: 8 }}>
      <Text style={{ fontSize: 24, fontWeight: "700" }}>{restaurant.name}</Text>
      <Text>{restaurant.description}</Text>
      <Text>⭐ Rating: {restaurant.rating}</Text>
      <Text>💲 Nivel de precio: {restaurant.priceLevel}</Text>
      <Text>📍 Dirección: {restaurant.location.address}</Text>
      <Text>🌎 País: {restaurant.country}</Text>
      <Text>💱 Moneda: {restaurant.currency}</Text>
      <Text>
        🍽️ Categorías:{" "}
        {restaurant.categories && restaurant.categories.length > 0
          ? restaurant.categories.join(", ")
          : "Sin categorías"}
      </Text>
      <Text>{restaurant.isOpenNow ? "🟢 Abierto ahora" : "🔴 Cerrado"}</Text>
    </View>
  );
}
