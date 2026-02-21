import React from "react";
import { ErrorManager } from "../managers/ErrorManager";

type Props = {
  children: React.ReactNode;
};

export class AppErrorBoundary extends React.Component<Props> {
  componentDidCatch(error: Error, info: any) {
    ErrorManager.capture(error, { info });
  }

  render() {
    return this.props.children;
  }
}