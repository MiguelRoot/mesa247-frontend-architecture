import httpClient from "@/src/core/http-client";
import { Restaurant } from "./types";

export const getRestaurant = async (): Promise<Restaurant[]> => {
  const { data } = await httpClient.get("/restaurants", {
    params: { q: "maido" },
  });
  console.log("Datos recibidos:", data);
  return data;
};

export const getRestaurantById = async (id: string): Promise<Restaurant> => {
  const { data } = await httpClient.get(`/restaurants/${id}`);
  return data;
};
