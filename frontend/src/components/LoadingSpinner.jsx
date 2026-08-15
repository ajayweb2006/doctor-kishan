import React from 'react';
import { Loader2 } from 'lucide-react';

export const LoadingSpinner = ({ message = "Loading healthcare information..." }) => {
  return (
    <div className="flex flex-col items-center justify-center p-12 space-y-4 text-center">
      <Loader2 className="w-12 h-12 text-emerald-600 animate-spin" />
      <p className="font-bold text-slate-700 text-lg">{message}</p>
    </div>
  );
};
