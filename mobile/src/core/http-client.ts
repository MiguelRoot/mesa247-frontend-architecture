import { ErrorManager } from "@/src/observability/managers/ErrorManager";
import { PerformanceManager } from "@/src/observability/managers/PerformanceManager";
import axios, { AxiosError } from "axios";

type RequestConfigWithMetadata = {
  metadata?: {
    startTime: number;
  };
};

// Configuración base para el cliente HTTP con Axios
const httpClient = axios.create({
  baseURL: "/api",
  headers: {
    "Content-Type": "application/json",
    "x-client-type": "mobile",
  },
});

httpClient.interceptors.request.use((config) => {
  (config as typeof config & RequestConfigWithMetadata).metadata = {
    startTime: performance.now(),
  };

  // Supongamos que el tenantId viene de una variable de entorno o de la URL
  config.params = {
    ...config.params,
    tenantId: "mesa247-pe",
  };
  return config;
});

httpClient.interceptors.response.use(
  (response) => {
    const configWithMetadata = response.config as typeof response.config &
      RequestConfigWithMetadata;
    const duration = configWithMetadata.metadata
      ? performance.now() - configWithMetadata.metadata.startTime
      : 0;

    PerformanceManager.trackApi(
      response.config.url ?? "unknown-url",
      duration,
      response.status,
    );

    return response;
  },
  (error: AxiosError) => {
    const configWithMetadata = error.config as
      | (typeof error.config & RequestConfigWithMetadata)
      | undefined;
    const duration = configWithMetadata?.metadata
      ? performance.now() - configWithMetadata.metadata.startTime
      : 0;

    if (error.config) {
      PerformanceManager.trackApi(
        error.config.url ?? "unknown-url",
        duration,
        error.response?.status,
      );
    }

    ErrorManager.capture(error as Error, {
      type: "network_error",
      duration,
      method: error.config?.method?.toUpperCase(),
      url: error.config?.url,
      status: error.response?.status,
    });

    console.error("---------- Error en petición HTTP ----------");
    if (error.config) {
      console.error(
        `Ruta: ${error.config.method?.toUpperCase()} ${error.config.url}`,
      );
    }
    if (error.response) {
      console.error("Datos de Error:", error.response.data);
      console.error("Estado:", error.response.status);
    } else if (error.request) {
      console.error("Error de Petición (sin respuesta):", error.request);
    } else {
      console.error("Error de Configuración:", error.message);
    }
    return Promise.reject(error);
  },
);

export default httpClient;
