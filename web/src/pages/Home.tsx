import { getRestaurant } from "@/api/restaurant/restaurant-api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Filters from "@/pages/components/Filters";
import { restaurantFiltersAtom } from "@/states/restaurant-state";
import { useInfiniteQuery } from "@tanstack/react-query";
import { useAtomValue } from "jotai";
import { useEffect, useState } from "react";

export default function Home() {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const { minRating, sort, isOpenNow } = useAtomValue(restaurantFiltersAtom);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedSearch(search);
    }, 400);

    return () => clearTimeout(timeout);
  }, [search]);

  const {
    data,
    isLoading,
    isError,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery({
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

  const restaurants = data?.pages.flatMap((page) => page.data) ?? [];

  return (
    <section className="p-6">
      <h1 className="mb-4 text-2xl font-bold">Restaurantes</h1>

      <div className="mb-4 max-w-md">
        <Input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Buscar restaurante por nombre..."
        />
      </div>

      {isError && (
        <div className="mb-4 text-red-600">
          Error al cargar restaurantes: {(error as Error).message}
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-[280px_1fr]">
        <Filters />

        <div className="min-h-40">
        {isLoading ? (
          <div className="text-sm text-gray-600">Cargando restaurantes...</div>
        ) : (
          <>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {restaurants.map((restaurant) => (
                <article
                  key={restaurant.id}
                  className="rounded-lg border border-gray-200 p-4 shadow-sm"
                >
                  <img
                    src={restaurant.imageUrl}
                    alt={restaurant.name}
                    className="mb-3 h-40 w-full rounded-md object-cover"
                  />
                  <h2 className="text-lg font-semibold">{restaurant.name}</h2>
                  <p className="mt-1 text-sm text-gray-600">{restaurant.description}</p>
                  <div className="mt-3 flex items-center justify-between text-sm">
                    <span>⭐ {restaurant.rating}</span>
                    <span>{"$".repeat(restaurant.priceLevel)}</span>
                  </div>
                  <p className="mt-2 text-xs text-gray-500">{restaurant.location.address}</p>
                  <p className="mt-1 text-xs">{restaurant.isOpenNow ? "Abierto ahora" : "Cerrado ahora"}</p>
                </article>
              ))}
            </div>

            {hasNextPage && (
              <div className="mt-6 flex justify-center">
                <Button onClick={() => fetchNextPage()} disabled={isFetchingNextPage}>
                  {isFetchingNextPage ? "Cargando más..." : "Mostrar más"}
                </Button>
              </div>
            )}
          </>
        )}
      </div>
      </div>
    </section>
  );
}
