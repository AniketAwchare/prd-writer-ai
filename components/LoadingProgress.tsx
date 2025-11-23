'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const loadingSteps = [
  { label: 'Analyzing your inputs', duration: 3000 },
  { label: 'Structuring PRD sections', duration: 5000 },
  { label: 'Generating comprehensive content', duration: 10000 },
  { label: 'Finalizing your PRD', duration: 15000 },
];

export default function LoadingProgress() {
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 95) return prev;
        return prev + 1;
      });
    }, 300);

    const stepInterval = setInterval(() => {
      setCurrentStep((prev) => (prev < loadingSteps.length - 1 ? prev + 1 : prev));
    }, 6000);

    return () => {
      clearInterval(progressInterval);
      clearInterval(stepInterval);
    };
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="glass border border-gray-200 dark:border-gray-700 rounded-3xl shadow-2xl p-10 max-w-md w-full mx-4"
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        {/* AI Robot Animation */}
        <div className="flex justify-center mb-8">
          <motion.div
            className="text-7xl drop-shadow-lg"
            animate={{
              rotate: [0, 10, -10, 0],
              y: [0, -10, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            🤖
          </motion.div>
        </div>

        {/* Title */}
        <h3 className="text-2xl font-bold text-center bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2">
          Generating Your PRD
        </h3>
        <p className="text-center text-gray-600 dark:text-gray-400 mb-8">
          AI is crafting your comprehensive document
        </p>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
            <span>Progress</span>
            <span>{progress}%</span>
          </div>
          <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden shadow-inner">
            <motion.div
              className="h-full bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 shadow-lg"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>

        {/* Loading Steps */}
        <div className="space-y-3">
          {loadingSteps.map((step, index) => (
            <motion.div
              key={index}
              className={`flex items-center gap-3 p-3 rounded-xl transition-all duration-300 ${
                index === currentStep
                  ? 'bg-indigo-50 dark:bg-indigo-900/30 border-2 border-indigo-400 dark:border-indigo-600'
                  : index < currentStep
                  ? 'bg-emerald-50 dark:bg-emerald-900/30 border-2 border-emerald-400 dark:border-emerald-600'
                  : 'bg-gray-50 dark:bg-gray-800/50 border-2 border-gray-200 dark:border-gray-700'
              }`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="flex-shrink-0">
                {index < currentStep ? (
                  <motion.div
                    className="w-6 h-6 bg-emerald-500 dark:bg-emerald-400 rounded-full flex items-center justify-center shadow-md"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 500, damping: 15 }}
                  >
                    <span className="text-white text-sm font-bold">✓</span>
                  </motion.div>
                ) : index === currentStep ? (
                  <motion.div
                    className="w-6 h-6 border-4 border-indigo-600 dark:border-indigo-400 border-t-transparent rounded-full"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  />
                ) : (
                  <div className="w-6 h-6 bg-gray-300 dark:bg-gray-600 rounded-full" />
                )}
              </div>
              <span
                className={`font-medium ${
                  index === currentStep
                    ? 'text-indigo-900 dark:text-indigo-200'
                    : index < currentStep
                    ? 'text-emerald-900 dark:text-emerald-200'
                    : 'text-gray-500 dark:text-gray-400'
                }`}
              >
                {step.label}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Fun Fact */}
        <motion.div
          className="mt-8 p-4 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl border border-purple-200 dark:border-purple-800"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
        >
          <p className="text-sm text-center text-gray-700 dark:text-gray-300">
            <span className="font-semibold">💡 Tip:</span> Our AI analyzes industry best practices to create comprehensive PRDs
          </p>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

