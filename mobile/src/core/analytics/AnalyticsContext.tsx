import { createContext } from "react";
import { analytics } from "./analyticsInstance";
import { AnalyticsManager } from "./AnalyticsManager";

export const AnalyticsContext = createContext<AnalyticsManager>(analytics);
