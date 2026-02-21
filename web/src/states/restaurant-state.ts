import { atom } from "jotai";

export type RatingFilter = "0" | "3" | "4" | "4.5";
export type SortFilter = "rating_desc" | "rating_asc";
export type OpenNowFilter = "all" | "open";

export interface RestaurantFilters {
  minRating: RatingFilter;
  sort: SortFilter;
  isOpenNow: OpenNowFilter;
}

export const restaurantFiltersAtom = atom<RestaurantFilters>({
  minRating: "0",
  sort: "rating_desc",
  isOpenNow: "all",
});
