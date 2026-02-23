import { AnalyticsManager } from "./AnalyticsManager";
import { ConsoleProvider } from "./providers/ConsoleProvider";

export const analytics = new AnalyticsManager(new ConsoleProvider());
