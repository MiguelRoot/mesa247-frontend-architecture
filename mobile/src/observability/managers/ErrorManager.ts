type ErrorContext = Record<string, any>;

export interface ErrorProvider {
  capture(error: Error, context?: ErrorContext): void;
}

class ErrorManagerClass {
  private provider?: ErrorProvider;

  setProvider(provider: ErrorProvider) {
    this.provider = provider;
  }

  capture(error: Error, context?: ErrorContext) {
    console.error("Captured error:", error, context);
    this.provider?.capture(error, context);
  }
}

export const ErrorManager = new ErrorManagerClass();