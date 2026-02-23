import RestaurantDetailScreen from "@/src/features/restaurant/RestaurantDetailScreen";
import { Stack, useLocalSearchParams } from "expo-router";

export default function RestaurantScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <>
      <Stack.Screen options={{ title: "Restaurante" }} />
      <RestaurantDetailScreen id={id} />
    </>
  );
}
