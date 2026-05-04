import React from "react";

const SkeletonBlock = ({ className }) => (
  <div className={`bg-gray-200/80 rounded ${className}`} />
);

const SkeletonCard = ({ count = 3 }) => {
  return (
    <div className="grid grid-cols-1 gap-4">
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={`skeleton-card-${index}`}
          className="animate-pulse bg-white p-4 rounded-lg shadow-sm border border-gray-100"
        >
          <div className="flex justify-between items-start">
            <div className="w-full max-w-sm">
              <SkeletonBlock className="h-4 w-1/3 mb-3" />
              <SkeletonBlock className="h-3 w-1/2" />
            </div>
            <div className="w-20">
              <SkeletonBlock className="h-4 w-16 mb-2 ml-auto" />
              <SkeletonBlock className="h-5 w-20 ml-auto rounded-full" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SkeletonCard;
