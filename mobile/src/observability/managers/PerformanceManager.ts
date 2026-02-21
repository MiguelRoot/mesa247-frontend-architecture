class PerformanceManagerClass {
  init() {
    // aquí podrías iniciar SDK de performance
  }

  trackApi(endpoint: string, duration: number, status?: number) {
    console.log("API metric", { endpoint, duration, status });
  }

  trackScreen(screen: string, duration: number) {
    console.log("Screen metric", { screen, duration });
  }
}

export const PerformanceManager = new PerformanceManagerClass();