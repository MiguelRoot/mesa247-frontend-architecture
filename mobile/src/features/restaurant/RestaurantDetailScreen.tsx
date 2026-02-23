import { useRestaurantDetail } from "@/src/features/restaurant/hooks/restaurant-hook";
import { ActivityIndicator, Text, View } from "react-native";

export default function RestaurantDetailScreen({ id }: { id: string }) {
  const { data: restaurant, isLoading, isError } = useRestaurantDetail(id);

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
        <Text>Cargando detalle...</Text>
      </View>
    );
  }

  if (isError) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text>No se pudo cargar el detalle del restaurante</Text>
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
