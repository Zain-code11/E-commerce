import React from "react";

const Loading = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white dark:bg-gray-900">
      <div className="text-center" data-aos="fade-up">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-[#4263eb] mx-auto mb-4"></div>
        <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-2">
          Loading...
        </h2>
        <p className="text-gray-600 dark:text-gray-300">
          Please wait while we load the content
        </p>
      </div>
    </div>
  );
};

export default Loading;
