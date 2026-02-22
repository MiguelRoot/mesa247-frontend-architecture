import RestaurantDetailScreen from "@/src/features/restaurant/RestaurantDetailScreen";
import { useLocalSearchParams } from "expo-router";

export default function RestaurantScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <RestaurantDetailScreen id={id} />;
}
