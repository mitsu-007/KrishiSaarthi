import React from 'react';
import { Loader2, Sprout } from 'lucide-react';

interface LoadingStateProps {
  message?: string;
  submessage?: string;
}

export const LoadingState: React.FC<LoadingStateProps> = ({
  message = 'Analyzing your farm information...',
  submessage = 'Evaluating soil compatibility, regional climate, and seasonal yield factors...'
}) => {
  return (
    <div className="flex flex-col items-center justify-center p-8 sm:p-12 text-center bg-[#0B1F18]/60 backdrop-blur-md rounded-2xl border border-white/15 my-6 animate-pulse text-white">
      <div className="relative mb-5 flex items-center justify-center">
        <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center animate-bounce border border-emerald-400/30">
          <Sprout className="w-8 h-8" />
        </div>
        <Loader2 className="w-20 h-20 text-emerald-400 animate-spin absolute -inset-2" />
      </div>

      <h3 className="text-lg font-bold text-white mb-1">
        {message}
      </h3>
      <p className="text-xs sm:text-sm text-white/70 max-w-md">
        {submessage}
      </p>
    </div>
  );
};
