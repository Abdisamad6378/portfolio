"use client";

import { Component, type ReactNode } from "react";

type Props = { children: ReactNode; fallback: ReactNode; name: string };

/** Keeps one broken piece (on an unusual browser) from blanking the whole page. */
export default class SafeBoundary extends Component<Props, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: unknown) {
    console.error(`${this.props.name} failed, showing a simpler version:`, error);
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}
