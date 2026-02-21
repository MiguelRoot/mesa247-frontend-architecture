
import httpClient from "@/core/http-client";
import type { Restaurant, RestaurantQueryParams } from "./types";

export interface GetRestaurantResponse {
  data: Restaurant[];
  meta: {
    total: number;
    page: number;
    pageSize: number;
    hasNextPage: boolean;
  };
}

export const getRestaurant = async ({
  q,
  isOpenNow,
  minRating,
  page = "1",
  pageSize = "6",
  sort = "rating_desc",
}: RestaurantQueryParams): Promise<GetRestaurantResponse> => {
  const { data } = await httpClient.get<GetRestaurantResponse>("/restaurants", {
    params: {
      tenantId: "mesa247-pe",
      q,
      isOpenNow,
      minRating,
      page,
      pageSize,
      sort,
    },
  });

  console.log("Respuesta de getRestaurant:", data); // Log para depuración
  return data;
};

export const getRestaurantById = async (id: string): Promise<Restaurant> => {
  const { data } = await httpClient.get(`/restaurants/${id}`);
  return data;
};
