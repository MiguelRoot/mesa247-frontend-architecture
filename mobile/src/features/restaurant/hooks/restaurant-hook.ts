import {
  getRestaurant,
  getRestaurantById,
} from "@/src/api/restaurant/restaurant-api";
import { useInfiniteQuery, useQuery } from "@tanstack/react-query";

const PAGE_SIZE = 6;

export const restaurantKeys = {
  all: ["restaurants"] as const,
  detail: (id: string) => ["restaurants", id] as const,
};

export function useRestaurants() {
  const query = useInfiniteQuery({
    queryKey: restaurantKeys.all,
    initialPageParam: 1,
    queryFn: ({ pageParam }) =>
      getRestaurant({
        page: String(pageParam),
        pageSize: String(PAGE_SIZE),
      }),
    getNextPageParam: (lastPage, allPages) =>
      lastPage.length === PAGE_SIZE ? allPages.length + 1 : undefined,
  });

  return {
    ...query,
    data: query.data?.pages.flat() ?? [],
  };
}

export function useRestaurantDetail(id: string) {
  return useQuery({
    queryKey: restaurantKeys.detail(id),
    queryFn: () => getRestaurantById(id),
    enabled: Boolean(id),
  });
}
