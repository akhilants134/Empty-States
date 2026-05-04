import React from "react";
import { Inbox } from "lucide-react";

const EmptyState = ({ title, message, actionLabel, onAction }) => {
  return (
    <div className="bg-gray-50 border border-gray-100 rounded-xl p-10 text-center flex flex-col items-center">
      <div className="w-14 h-14 rounded-full bg-white border border-gray-200 text-gray-500 flex items-center justify-center mb-4">
        <Inbox size={24} />
      </div>
      <h2 className="text-xl font-bold text-gray-800 mb-2">{title}</h2>
      <p className="text-sm text-gray-600 max-w-xl mb-7">{message}</p>

      {actionLabel && onAction && (
        <button
          onClick={onAction}
          className="bg-blue-600 text-white px-6 py-2.5 rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
};

export default EmptyState;
