import httpClient from "@/src/core/http-client";
import { Restaurant, RestaurantQueryParams } from "./types";

export const getRestaurant = async (
  params: RestaurantQueryParams,
): Promise<Restaurant[]> => {
  const { data } = await httpClient.get("/restaurants", {
    params: params,
  });

  // Mirage puede devolver respuesta paginada { data, meta }
  if (Array.isArray(data)) return data as Restaurant[];
  if (data && Array.isArray(data.data)) return data.data as Restaurant[];

  return [];
};

export const getRestaurantById = async (id: string): Promise<Restaurant> => {
  const { data } = await httpClient.get(`/restaurants/${id}`);
  return data;
};
