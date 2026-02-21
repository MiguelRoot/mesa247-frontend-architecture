import axios, { AxiosError } from "axios";

// Configuración base para el cliente HTTP con Axios
const httpClient = axios.create({
  baseURL: "/api",
  headers: {
    "Content-Type": "application/json",
    "x-client-type": "mobile",
  },
});

httpClient.interceptors.request.use((config) => {
  // Supongamos que el tenantId viene de una variable de entorno o de la URL
  config.params = {
    ...config.params,
    tenantId: "mesa247-pe",
  };
  return config;
});

httpClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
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
