import { createServer, Model, Registry, Response, Server } from "miragejs";

// ==========================================
// 1. INTERFACES (La base de tu contrato)
// ==========================================
export interface Restaurant {
  id: string;
  tenantId: string;
  name: string;
  description: string;
  imageUrl: string;
  rating: number;
  priceLevel: 1 | 2 | 3 | 4;
  categories: string[];
  isOpenNow: boolean;
  country: string;
  currency: string;
  location: {
    address: string;
    lat: number;
    lng: number;
  };
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: {
    total: number;
    page: number;
    pageSize: number;
    hasNextPage: boolean;
  };
}

export interface RestaurantQueryParams {
  tenantId?: string;
  q?: string;
  category?: string;
  sort?: "rating_desc" | "name_asc";
  page?: string;
  pageSize?: string;
}

// ==========================================
// 2. DEFINICIÓN DEL REGISTRY (Para evitar errores de Schema)
// ==========================================
// Definimos el Registry para que Mirage sepa que existe "restaurant"
type MyRegistry = Registry<
  {
    restaurant: typeof Model;
  },
  {}
>;

type MySchema = any; // Usamos any aquí para evitar el error de -types, pero mantendremos el tipado en la lógica

// ==========================================
// 3. MOCK DATA
// ==========================================
const MOCK_RESTAURANTS: Restaurant[] = [
  {
    id: "1",
    tenantId: "mesa247-pe",
    name: "Central Restaurante",
    description: "Cocina peruana de vanguardia.",
    imageUrl: "https://picsum.photos/seed/1/600/400",
    rating: 4.9,
    priceLevel: 4,
    categories: ["Peruana"],
    isOpenNow: true,
    country: "PE",
    currency: "PEN",
    location: { address: "Miraflores", lat: -12.13, lng: -77.02 },
  },
  {
    id: "2",
    tenantId: "mesa247-pe",
    name: "Maido",
    description: "Cocina Nikkei.",
    imageUrl: "https://picsum.photos/seed/2/600/400",
    rating: 4.8,
    priceLevel: 4,
    categories: ["Nikkei"],
    isOpenNow: true,
    country: "PE",
    currency: "PEN",
    location: { address: "Miraflores", lat: -12.12, lng: -77.03 },
  },
];

// ==========================================
// 4. SERVIDOR MIRAGEJS
// ==========================================
export function makeServer({ environment = "development" } = {}): Server {
  return createServer({
    environment,

    models: {
      restaurant: Model.extend<Partial<Restaurant>>({}),
    },

    seeds(server) {
      MOCK_RESTAURANTS.forEach((obj) =>
        server.create("restaurant", obj as any),
      );
    },

    routes() {
      this.namespace = "api";
      this.timing = 1000; // Latencia requerida

      this.get("/restaurants", (schema: MySchema, request) => {
        // Simular error aleatorio 5% (Requerimiento Observabilidad)
        if (Math.random() < 0.05) {
          return new Response(500, {}, { error: "Internal Server Error" });
        }

        const params = request.queryParams as RestaurantQueryParams;

        if (!params.tenantId) {
          return new Response(400, {}, { error: "tenantId es requerido" });
        }

        // Recuperar datos y tiparlos manualmente para máxima seguridad
        const allRestaurants = schema.db.restaurants as Restaurant[];

        let filtered = allRestaurants.filter(
          (res) => res.tenantId === params.tenantId,
        );

        // Búsqueda
        if (params.q) {
          const q = params.q.toLowerCase();
          filtered = filtered.filter((r) => r.name.toLowerCase().includes(q));
        }

        // Sorting
        if (params.sort === "rating_desc") {
          filtered.sort((a, b) => b.rating - a.rating);
        }

        // Paginación
        const page = Number(params.page) || 1;
        const pageSize = Number(params.pageSize) || 10;
        const start = (page - 1) * pageSize;
        const end = start + pageSize;

        const response: PaginatedResponse<Restaurant> = {
          data: filtered.slice(start, end),
          meta: {
            total: filtered.length,
            page,
            pageSize,
            hasNextPage: end < filtered.length,
          },
        };

        return response;
      });

      this.get("/restaurants/:id", (schema: MySchema, request) => {
        const id = request.params.id;
        const restaurant = schema.db.restaurants.find(id);
        return restaurant || new Response(404);
      });
    },
  });
}
