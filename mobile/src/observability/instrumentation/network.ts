import { ErrorManager } from "../managers/ErrorManager";
import { PerformanceManager } from "../managers/PerformanceManager";

export async function instrumentedFetch(
  input: RequestInfo,
  init?: RequestInit,
) {
  const start = performance.now();

  try {
    const response = await fetch(input, init);
    const duration = performance.now() - start;

    PerformanceManager.trackApi(
      typeof input === "string" ? input : input.toString(),
      duration,
      response.status,
    );

    return response;
  } catch (error) {
    const duration = performance.now() - start;

    ErrorManager.capture(error as Error, {
      type: "network_error",
      duration,
    });

    throw error;
  }
}
