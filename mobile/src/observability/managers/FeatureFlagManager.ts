class FeatureFlagManagerClass {
  private flags: Record<string, boolean> = {};

  init() {
    // aquí podrías cargar flags remotos
  }

  setFlag(name: string, value: boolean) {
    this.flags[name] = value;
  }

  isEnabled(name: string) {
    return !!this.flags[name];
  }
}

export const FeatureFlagManager = new FeatureFlagManagerClass();