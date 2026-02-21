import { PerformanceManager } from "../managers/PerformanceManager";

export function trackScreenLoad(screen: string, startTime: number) {
  const duration = performance.now() - startTime;
  PerformanceManager.trackScreen(screen, duration);
}