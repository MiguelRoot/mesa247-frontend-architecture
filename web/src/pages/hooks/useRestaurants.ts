import { getRestaurant } from "@/api/restaurant/restaurant-api";
import { restaurantFiltersAtom } from "@/states/restaurantAtoms";
import { useInfiniteQuery } from "@tanstack/react-query";
import { useAtomValue } from "jotai";

interface UseRestaurantsParams {
  debouncedSearch: string;
}

export default function useRestaurants({ debouncedSearch }: UseRestaurantsParams) {
  const { minRating, sort, isOpenNow } = useAtomValue(restaurantFiltersAtom);

  const query = useInfiniteQuery({
    queryKey: ["restaurants", debouncedSearch, isOpenNow, sort, minRating],
    queryFn: ({ pageParam }) =>
      getRestaurant({
        q: debouncedSearch,
        isOpenNow: isOpenNow === "open" ? "true" : undefined,
        minRating,
        sort,
        page: pageParam.toString(),
        pageSize: "6",
      }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) =>
      lastPage.meta.hasNextPage ? lastPage.meta.page + 1 : undefined,
  });

  const restaurants = query.data?.pages.flatMap((page) => page.data) ?? [];

  return {
    ...query,
    restaurants,
  };
}
