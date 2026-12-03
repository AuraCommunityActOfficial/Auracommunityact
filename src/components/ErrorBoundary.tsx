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
    return 'An unexpected error occurred while loading this page. Your session and data remain safe.';
  }

  const msg = error.message;

  // Handle structured Firestore JSON errors gracefully
  if (msg.startsWith('{') && msg.includes('"operationType"')) {
    return 'We had trouble connecting to the database right now. Please try again or reload the website.';
  }

  if (msg.toLowerCase().includes('webgl')) {
    return 'A graphics rendering issue occurred in your browser. You can try again or reload the page.';
  }

  if (msg.toLowerCase().includes('loading chunk') || msg.toLowerCase().includes('dynamically imported module')) {
    return 'A newer version of the website is available. Please reload the website to fetch the latest files.';
  }

  return 'An unexpected error occurred while displaying this page. Please try again or reload the website.';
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
    console.error('Aura Application ErrorBoundary caught an error:', error, errorInfo);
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
          className="min-h-screen w-full bg-[#050505] text-white flex items-center justify-center p-6 relative overflow-hidden"
          role="alert"
        >
          {/* Ambient glow matching Aura theme */}
          <div className="absolute top-[-15%] left-[-10%] w-[45%] h-[45%] rounded-full bg-[#00F3FF]/10 blur-[140px] pointer-events-none" />
          <div className="absolute bottom-[-15%] right-[-10%] w-[45%] h-[45%] rounded-full bg-[#FF00C1]/10 blur-[140px] pointer-events-none" />

          <div className="relative z-10 w-full max-w-lg rounded-3xl bg-white/[0.04] backdrop-blur-2xl border border-white/15 p-8 sm:p-10 text-center shadow-2xl">
            <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-[#FF00C1]/10 border border-[#FF00C1]/30 flex items-center justify-center text-[#FF00C1]">
              <AlertTriangle className="w-8 h-8" />
            </div>

            <p className="text-[11px] font-mono uppercase tracking-[0.25em] text-[#00F3FF] mb-2">
              Aura Community ACT
            </p>
            <h1 className="font-syncopate font-bold text-2xl sm:text-3xl text-white mb-4">
              Something went wrong.
            </h1>
            <p className="text-sm sm:text-base text-white/70 leading-relaxed mb-8">
              {friendlyMessage}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                type="button"
                onClick={this.handleTryAgain}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white font-semibold text-sm transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4 text-[#00F3FF]" />
                <span>Try Again</span>
              </button>

              <button
                type="button"
                onClick={this.handleReload}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-[#00F3FF] hover:bg-[#00e1ec] text-black font-bold text-sm transition shadow-[0_0_25px_rgba(0,243,255,0.35)] flex items-center justify-center gap-2 cursor-pointer"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Reload Website</span>
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
