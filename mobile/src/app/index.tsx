import { Button, Text, View } from "react-native";
import { getRestaurant } from "../api/restaurant/restaurant-api";

export default function HomeScreen() {
  const handlePress = () => {
    console.log("Botón presionado");
    getRestaurant();
  };

  return (
    <View>
      <Text>Welcome to the Home Screen!</Text>
      <Button title="Presionar" onPress={handlePress} />
    </View>
  );
}
