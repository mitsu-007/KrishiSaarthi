import React from 'react';
import { AlertCircle } from 'lucide-react';
import { Button } from '../Button/Button';
import { getSafeErrorMessage } from '../../services/recommendationApi';

interface ErrorStateProps {
  title?: string;
  message?: string | unknown;
  onRetry?: () => void;
}

export const ErrorState: React.FC<ErrorStateProps> = ({
  title = 'Something went wrong.',
  message = 'Please check your information and try again.',
  onRetry
}) => {
  const safeMessage = typeof message === 'string' ? message : getSafeErrorMessage(message);

  return (
    <div className="flex flex-col items-center justify-center p-8 text-center bg-rose-950/30 backdrop-blur-md rounded-2xl border border-rose-500/30 my-6 text-white">
      <div className="p-3 bg-rose-500/20 text-rose-300 rounded-full mb-3 border border-rose-400/30">
        <AlertCircle className="w-7 h-7" />
      </div>

      <h3 className="text-base font-bold text-rose-200 mb-1">
        {title}
      </h3>
      <p className="text-xs sm:text-sm text-white/80 max-w-sm mb-4">
        {safeMessage}
      </p>

      {onRetry && (
        <Button variant="outline" size="sm" onClick={onRetry}>
          Try Again
        </Button>
      )}
    </div>
  );
};
