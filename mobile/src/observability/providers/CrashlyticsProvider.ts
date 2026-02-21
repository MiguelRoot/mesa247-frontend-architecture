import { ErrorProvider } from "../managers/ErrorManager";

export class CrashlyticsProvider implements ErrorProvider {
  capture(error: Error, context?: Record<string, any>) {
    // aquí iría el SDK real
    console.log("Sending error to crash service", error, context);
  }
}