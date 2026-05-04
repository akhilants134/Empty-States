import React from "react";
import { AlertTriangle } from "lucide-react";

const ErrorMessage = ({ message, onRetry }) => {
  return (
    <div className="bg-red-50 border border-red-100 rounded-xl p-8 text-center flex flex-col items-center">
      <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center mb-4">
        <AlertTriangle size={22} />
      </div>
      <h2 className="text-lg font-bold text-red-900 mb-2">
        Something went wrong
      </h2>
      <p className="text-sm text-red-700 max-w-xl mb-6">{message}</p>

      {onRetry && (
        <button
          onClick={onRetry}
          className="bg-red-600 text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-red-700 transition-colors"
        >
          Try again
        </button>
      )}
    </div>
  );
};

export default ErrorMessage;
