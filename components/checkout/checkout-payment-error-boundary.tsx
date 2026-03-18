"use client";

import { Component, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  onRetry: () => void;
  onGoBack: () => void;
};

type State = {
  hasError: boolean;
};

/**
 * Error boundary for the Stripe payment section.
 * Catches SecurityError (cross-origin iframe access) and "Rendered more hooks" errors
 * that can occur with Stripe Elements + Next.js canary.
 */
export class CheckoutPaymentErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    // Log but don't rethrow - we've handled it
    if (process.env.NODE_ENV === "development") {
      console.warn("[CheckoutPayment] Caught error:", error.message);
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-6">
          <p className="mb-4 text-sm text-amber-800">
            The payment form could not be loaded. This can happen due to browser
            extensions or temporary connection issues.
          </p>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => {
                this.setState({ hasError: false });
                this.props.onRetry();
              }}
              className="rounded bg-amber-600 px-4 py-2 text-sm font-medium text-white hover:bg-amber-700"
            >
              Try again
            </button>
            <button
              type="button"
              onClick={this.props.onGoBack}
              className="rounded border border-amber-300 px-4 py-2 text-sm font-medium text-amber-800 hover:bg-amber-100"
            >
              Back to details
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
