import { ErrorManager } from "../managers/ErrorManager";
import { PerformanceManager } from "../managers/PerformanceManager";

export async function instrumentedFetch(
  input: Function,
  init?: RequestInit
) {
  const start = performance.now();

  try {
    const duration = performance.now() - start;
    const response = await input();

    PerformanceManager.trackApi(
      typeof input === "string" ? input : input.toString(),
      duration,
      200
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