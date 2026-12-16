import { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
  fallbackTitle?: string;
  fallbackMessage?: string;
  onReset?: () => void;
}

interface State {
  hasError: boolean;
  error?: Error;
}

/**
 * Section-level error boundary that shows an inline recovery card
 * instead of crashing the entire application.
 * 
 * Use this to wrap individual sections (setup viewer, AI engineer, etc.)
 * so a failure in one section doesn't take down the whole app.
 */
class SectionErrorBoundary extends Component<Props, State> {
  public state: State = { hasError: false };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('[SectionErrorBoundary]', error, errorInfo);
  }

  private handleReset = () => {
    const msg = this.state.error?.message || '';
    if (
      msg.includes('Failed to fetch dynamically imported module') ||
      msg.includes('Importing a module script failed')
    ) {
      window.location.reload();
      return;
    }
    this.setState({ hasError: false, error: undefined });
    this.props.onReset?.();
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div role="alert" className="bg-zinc-900 border border-red-500/30 rounded-xl p-6 text-center shadow-lg font-sans">
          <div className="bg-red-500/15 text-red-400 p-3 rounded-full w-12 h-12 mx-auto mb-3 flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h3 className="text-sm font-bold text-zinc-100 mb-1">
            {this.props.fallbackTitle || 'Something went wrong'}
          </h3>
          <p className="text-xs text-zinc-400 mb-4 max-w-sm mx-auto leading-relaxed">
            {this.props.fallbackMessage || 'This section encountered an error. Try resetting or refreshing the page.'}
          </p>
          {this.state.error && (
            <pre className="text-left bg-zinc-950 border border-zinc-800 rounded-lg p-3 mb-4 overflow-auto max-h-24 text-[11px] font-mono text-red-300 max-w-md mx-auto">
              {this.state.error.toString()}
            </pre>
          )}
          <button
            type="button"
            onClick={this.handleReset}
            className="bg-brand hover:bg-brand-hover text-white font-semibold text-xs py-2.5 px-5 min-h-[44px] rounded-lg transition-colors cursor-pointer"
          >
            Try Again
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default SectionErrorBoundary;
