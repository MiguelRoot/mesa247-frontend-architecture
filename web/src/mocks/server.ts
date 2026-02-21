/* eslint-disable */
import { createServer, Model, Response, Server } from "miragejs";
import restaurantsData from "./restaurants.json";
import type { RestaurantQueryParams } from "@/api/restaurant/types";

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



type MySchema = any; // Usamos any aquí para evitar el error de -types, pero mantendremos el tipado en la lógica

// ==========================================
// 3. MOCK DATA
// ==========================================
const MOCK_RESTAURANTS: Restaurant[] = restaurantsData as Restaurant[];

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

        if (params.isOpenNow === "true") {
          filtered = filtered.filter((r) => r.isOpenNow);
        }

        if (params.minRating) {
          const minRating = Number(params.minRating) || 0;
          filtered = filtered.filter((r) => r.rating >= minRating);
        }

        // Sorting
        if (params.sort === "rating_desc") {
          filtered.sort((a, b) => b.rating - a.rating);
        }

        if (params.sort === "rating_asc") {
          filtered.sort((a, b) => a.rating - b.rating);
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
