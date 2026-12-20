import { Component, ErrorInfo, ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
  onReset?: () => void;
  title?: string;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Graceful recovery via fallback UI
  }

  private handleReset = () => {
    this.setState({ hasError: false });
    this.props.onReset?.();
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div
          role="alert"
          className="architectural-grid flex min-h-[240px] flex-col items-center justify-center gap-3 p-6 text-center"
        >
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
            {this.props.title ?? 'View Recovery'}
          </p>
          <p className="max-w-md text-sm text-[var(--text-muted)]">
            A display module failed to load cleanly. You can retry or return to the main view.
          </p>
          <button
            type="button"
            onClick={this.handleReset}
            className="cursor-pointer rounded-[4px] border border-[var(--accent-primary-border)] bg-[var(--accent-primary-soft)] px-4 py-2 font-mono text-xs font-semibold text-[var(--accent-primary)] transition-colors hover:bg-[var(--accent-primary)] hover:text-white dark:hover:text-[var(--bg-canvas)]"
          >
            Retry View
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
