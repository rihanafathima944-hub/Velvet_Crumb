import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Velvet Crumb render error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FAF7F2] text-[#2C1E18] flex items-center justify-center px-6">
          <div className="max-w-md text-center border border-[#2C1E18]/12 bg-white rounded-sm p-8">
            <h1 className="font-serif text-3xl font-semibold mb-3">
              Velvet Crumb
            </h1>
            <p className="text-sm text-[#544038] mb-6 leading-relaxed">
              Something interrupted loading the storefront. Please refresh the
              page to try again.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-6 py-2.5 min-h-[42px] rounded-sm bg-[#2C1E18] text-[#FAF7F2] text-sm font-medium hover:bg-[#3F2C24] transition-colors cursor-pointer"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
