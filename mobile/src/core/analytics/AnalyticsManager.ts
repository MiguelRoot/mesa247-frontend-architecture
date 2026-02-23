import { TrackingPayload, TrackingProvider } from "./TrackingProvider";

export class AnalyticsManager {
  constructor(private provider: TrackingProvider) {}

  track(event: string, properties?: Record<string, any>) {
    const payload: TrackingPayload = { event, properties };
    this.provider.track(payload);
  }
}
