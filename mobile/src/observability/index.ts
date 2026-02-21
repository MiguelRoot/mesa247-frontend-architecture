import { ErrorManager } from "./managers/ErrorManager";
import { FeatureFlagManager } from "./managers/FeatureFlagManager";
import { PerformanceManager } from "./managers/PerformanceManager";
import { CrashlyticsProvider } from "./providers/CrashlyticsProvider";

export function initObservability() {
  const errorProvider = new CrashlyticsProvider();

  ErrorManager.setProvider(errorProvider);
  PerformanceManager.init();
  FeatureFlagManager.init();
}