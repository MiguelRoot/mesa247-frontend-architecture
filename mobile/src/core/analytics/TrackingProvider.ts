export interface TrackingPayload {
  event: string;
  properties?: Record<string, any>;
}

export interface TrackingProvider {
  track(payload: TrackingPayload): void;
}
