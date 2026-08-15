import React from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';

export const ErrorMessage = ({
  message = "Something went wrong. Please check your internet connection and try again.",
  onRetry
}) => {
  return (
    <div className="bg-red-50 border border-red-200 rounded-3xl p-6 text-center max-w-xl mx-auto space-y-4 shadow-sm">
      <div className="w-14 h-14 bg-red-100 text-red-600 rounded-2xl flex items-center justify-center mx-auto">
        <AlertCircle className="w-8 h-8" />
      </div>
      <h4 className="text-xl font-bold text-red-900">Connection or Service Notice</h4>
      <p className="text-red-700 font-medium text-base leading-relaxed">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="touch-target inline-flex items-center gap-2 px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-bold rounded-2xl shadow-sm cursor-pointer"
        >
          <RefreshCw className="w-5 h-5" />
          <span>Try Again</span>
        </button>
      )}
    </div>
  );
};
