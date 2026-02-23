import restaurantMessages from "@/src/features/restaurant/i18n/restaurant";
import { getLocales } from "expo-localization";

const messages = {
  restaurantsTitle: restaurantMessages.restaurantsTitle,
  noMoreRestaurants: {
    es: "No hay más restaurantes.",
    fr: "Il n'y a plus de restaurants.",
  },
} as const;

type SupportedLanguage = "es" | "fr";

function resolveLanguage(): SupportedLanguage {
  const primaryLocale = getLocales()[0]?.languageCode?.toLowerCase();
  if (primaryLocale === "fr") return "fr";
  return "es";
}

export function getRestaurantText() {
  const language = resolveLanguage();
  return {
    restaurantsTitle: messages.restaurantsTitle[language],
    noMoreRestaurants: messages.noMoreRestaurants[language],
  };
}
