import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  type OpenNowFilter,
  type RatingFilter,
  restaurantFiltersAtom,
  type SortFilter,
} from "@/states/restaurant-state";
import { useAtom } from "jotai";

export default function Filters() {
  const [filters, setFilters] = useAtom(restaurantFiltersAtom);

  return (
    <aside className="rounded-lg border border-gray-200 p-4 h-fit">
      <h2 className="mb-4 text-lg font-semibold">Filtros</h2>

      <div className="space-y-4">
        <div>
          <label className="mb-1 block text-sm font-medium">Rating mínimo</label>
          <RadioGroup
            value={filters.minRating}
            onValueChange={(value) =>
              setFilters((prev) => ({ ...prev, minRating: value as RatingFilter }))
            }
          >
            <label className="flex items-center gap-2 text-sm">
              <RadioGroupItem value="0" id="rating-0" />
              <span>Todos</span>
            </label>
            <label className="flex items-center gap-2 text-sm">
              <RadioGroupItem value="3" id="rating-3" />
              <span>3.0+</span>
            </label>
            <label className="flex items-center gap-2 text-sm">
              <RadioGroupItem value="4" id="rating-4" />
              <span>4.0+</span>
            </label>
            <label className="flex items-center gap-2 text-sm">
              <RadioGroupItem value="4.5" id="rating-45" />
              <span>4.5+</span>
            </label>
          </RadioGroup>
        </div>

        <div>
          <p className="mb-2 text-sm font-medium">Orden por estrellas</p>
          <RadioGroup
            value={filters.sort}
            onValueChange={(value) =>
              setFilters((prev) => ({ ...prev, sort: value as SortFilter }))
            }
          >
            <label className="flex items-center gap-2 text-sm">
              <RadioGroupItem value="rating_desc" id="sort-rating-desc" />
              <span>Mayor a menor</span>
            </label>
            <label className="flex items-center gap-2 text-sm">
              <RadioGroupItem value="rating_asc" id="sort-rating-asc" />
              <span>Menor a mayor</span>
            </label>
          </RadioGroup>
        </div>

        <div>
          <p className="mb-2 text-sm font-medium">Abierto ahora</p>
          <RadioGroup
            value={filters.isOpenNow}
            onValueChange={(value) =>
              setFilters((prev) => ({ ...prev, isOpenNow: value as OpenNowFilter }))
            }
          >
            <label className="flex items-center gap-2 text-sm">
              <RadioGroupItem value="all" id="open-all" />
              <span>Todos</span>
            </label>
            <label className="flex items-center gap-2 text-sm">
              <RadioGroupItem value="open" id="open-only" />
              <span>Solo abiertos</span>
            </label>
          </RadioGroup>
        </div>

        <div className="text-xs text-gray-500">Orden aplicado desde API</div>
      </div>
    </aside>
  );
}
