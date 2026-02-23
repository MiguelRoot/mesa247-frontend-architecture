import { TrackingPayload, TrackingProvider } from "./TrackingProvider";

export class ConsoleProvider implements TrackingProvider {
  track(payload: TrackingPayload) {
    console.log("Tracking:", payload);
  }
}
