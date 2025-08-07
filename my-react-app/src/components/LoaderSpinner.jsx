import React from "react";

const LoadingSpinner = () => {
  return (
    <div className="flex justify-center items-center py-4">
      <div className="w-6 h-6 border-4 border-green-600 border-t-transparent rounded-full animate-spin" />
    </div>
  );
};

export default LoadingSpinner;
