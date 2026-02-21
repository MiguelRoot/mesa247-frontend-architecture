// Tipos para localización y multi-tenancy
export type Currency = "PEN" | "USD" | "MXN";
export type CountryCode = "PE" | "MX" | "CL";

export interface Restaurant {
  id: string;
  tenantId: string; // Requerido [cite: 94]
  name: string;
  description: string;
  imageUrl: string;
  rating: number;
  priceLevel: 1 | 2 | 3 | 4; // Ej: $, $$, $$$, $$$$
  categories: string[];
  tags: string[];
  isOpenNow: boolean;

  // Localización [cite: 95, 96, 97]
  country: CountryCode;
  currency: Currency;
  timezone: string; // Ej: "America/Lima"

  // Ubicación (para el sorting por distancia fake)
  location: {
    lat: number;
    lng: number;
    address: string;
  };
}
