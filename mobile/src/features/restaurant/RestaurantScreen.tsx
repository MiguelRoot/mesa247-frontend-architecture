import { useAnalytics } from "@/src/core/analytics/useAnalytics";
import { useRestaurants } from "@/src/features/restaurant/hooks/restaurant-hook";
import { getRestaurantText } from "@/src/i18n/global";
import { router } from "expo-router";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  Text,
  View,
} from "react-native";

export default function RestaurantScreen() {
  const { restaurantsTitle, noMoreRestaurants } = getRestaurantText();
  const analytics = useAnalytics();
  const {
    data: restaurants = [],
    isLoading,
    isError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useRestaurants();

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
        <Text>Cargando restaurantes...</Text>
      </View>
    );
  }

  if (isError) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text>No se pudo cargar la lista de restaurantes</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={restaurants}
      keyExtractor={(item) => item.id}
      contentContainerStyle={{ padding: 16, gap: 12 }}
      ListHeaderComponent={
        <Text style={{ fontSize: 20, fontWeight: "700" }}>
          {restaurantsTitle}
        </Text>
      }
      ListEmptyComponent={<Text>No hay restaurantes disponibles.</Text>}
      ListFooterComponent={
        hasNextPage ? (
          <Pressable
            onPress={() => fetchNextPage()}
            style={{
              marginTop: 8,
              padding: 12,
              borderWidth: 1,
              borderColor: "#ddd",
              borderRadius: 8,
              alignItems: "center",
            }}
          >
            <Text>
              {isFetchingNextPage ? "Cargando más..." : "Mostrar más"}
            </Text>
          </Pressable>
        ) : (
          <Text style={{ textAlign: "center", marginTop: 8 }}>
            {noMoreRestaurants}
          </Text>
        )
      }
      renderItem={({ item }) => (
        <Pressable
          onPress={() => {
            router.push(`/restaurant/${item.id}`);
            analytics.track("restaurant_selected", { restaurantId: item.id });
          }}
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
