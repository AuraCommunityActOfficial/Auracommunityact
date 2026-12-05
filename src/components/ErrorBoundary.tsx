import React, { Component, ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RefreshCw, RotateCcw } from 'lucide-react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

function getFriendlyErrorMessage(error: Error | null): string {
  if (!error || !error.message) {
    return 'An unexpected error occurred while displaying this page. You can try again or reload the website.';
  }

  const msg = error.message;

  if (msg.startsWith('{') && msg.includes('"operationType"')) {
    return 'We could not complete a database request right now. Please try again or reload the page.';
  }

  if (msg.toLowerCase().includes('loading chunk') || msg.toLowerCase().includes('dynamically imported module')) {
    return 'A newer version of the website is available. Please reload to load the latest version.';
  }

  return 'An unexpected error occurred while loading this page. Please try again or reload the website.';
}

export default class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public state: ErrorBoundaryState = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Aura Community ACT ErrorBoundary caught an error:', error, errorInfo);
  }

  private handleTryAgain = () => {
    this.setState({ hasError: false, error: null });
  };

  private handleReload = () => {
    window.location.reload();
  };

  public render() {
    if (this.state.hasError) {
      const friendlyMessage = getFriendlyErrorMessage(this.state.error);

      return (
        <div
          className="min-h-screen w-full bg-[#F8FAFC] text-[#1F2937] flex items-center justify-center p-6"
          role="alert"
        >
          <div className="w-full max-w-lg rounded-lg bg-[#FFFFFF] border border-[#E5E7EB] p-8 sm:p-10 text-center">
            <div className="w-12 h-12 mx-auto mb-5 rounded-md bg-[#F8FAFC] border border-[#E5E7EB] flex items-center justify-center text-[#0866D9]">
              <AlertTriangle className="w-6 h-6" aria-hidden="true" />
            </div>

            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0866D9] mb-2">
              Aura Community ACT
            </p>
            <h1 className="font-display font-bold text-2xl text-[#111827] mb-3">
              Something went wrong
            </h1>
            <p className="text-sm sm:text-base text-[#64748B] leading-relaxed mb-8">
              {friendlyMessage}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                type="button"
                onClick={this.handleTryAgain}
                className="w-full sm:w-auto px-5 py-2.5 rounded-md bg-[#FFFFFF] hover:bg-[#F8FAFC] border border-[#E5E7EB] text-[#1F2937] font-semibold text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4 text-[#0866D9]" aria-hidden="true" />
                <span>Try Again</span>
              </button>

              <button
                type="button"
                onClick={this.handleReload}
                className="w-full sm:w-auto px-5 py-2.5 rounded-md bg-[#0866D9] hover:bg-[#0756B8] text-[#FFFFFF] font-semibold text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <RefreshCw className="w-4 h-4" aria-hidden="true" />
                <span>Reload Page</span>
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
