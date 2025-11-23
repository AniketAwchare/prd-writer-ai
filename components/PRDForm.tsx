'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { TemplateType, PRDFormData } from '@/types';

interface PRDFormProps {
  templateType: TemplateType;
  onSubmit: (data: PRDFormData) => void;
  onBack: () => void;
  isLoading: boolean;
}

const templateNames = {
  feature_launch: 'Feature Launch',
  platform_capability: 'Platform Capability',
  integration: 'Integration',
  experiment: 'Experiment',
};

export default function PRDForm({ templateType, onSubmit, onBack, isLoading }: PRDFormProps) {
  const [formData, setFormData] = useState<Partial<PRDFormData>>({
    templateType,
    featureName: '',
    problemStatement: '',
    targetPersona: '',
    proposedSolution: '',
    successMetrics: '',
    constraints: '',
    competitiveContext: '',
    userResearch: '',
    technicalConsiderations: '',
    dependencies: '',
    openQuestions: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof PRDFormData, string>>>({});
  const [showValidationError, setShowValidationError] = useState(false);

  const handleChange = (field: keyof PRDFormData, value: string) => {
    setFormData({ ...formData, [field]: value });
    if (errors[field]) {
      setErrors({ ...errors, [field]: '' });
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof PRDFormData, string>> = {};

    if (!formData.featureName?.trim()) {
      newErrors.featureName = 'Feature name is required';
    }
    if (!formData.problemStatement?.trim() || formData.problemStatement.trim().length < 20) {
      newErrors.problemStatement = `Problem statement is required (min 20 characters, you have ${formData.problemStatement?.trim().length || 0})`;
    }
    if (!formData.targetPersona?.trim() || formData.targetPersona.trim().length < 10) {
      newErrors.targetPersona = `Target persona is required (min 10 characters, you have ${formData.targetPersona?.trim().length || 0})`;
    }
    if (!formData.proposedSolution?.trim() || formData.proposedSolution.trim().length < 20) {
      newErrors.proposedSolution = `Proposed solution is required (min 20 characters, you have ${formData.proposedSolution?.trim().length || 0})`;
    }
    if (!formData.successMetrics?.trim() || formData.successMetrics.trim().length < 10) {
      newErrors.successMetrics = `Success metrics are required (min 10 characters, you have ${formData.successMetrics?.trim().length || 0})`;
    }
    if (!formData.constraints?.trim() || formData.constraints.trim().length < 10) {
      newErrors.constraints = `Constraints are required (min 10 characters, you have ${formData.constraints?.trim().length || 0})`;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted', formData);
    
    if (validateForm()) {
      console.log('Validation passed, submitting...');
      setShowValidationError(false);
      onSubmit(formData as PRDFormData);
    } else {
      console.log('Validation failed', errors);
      setShowValidationError(true);
      // Scroll to top to show error banner
      window.scrollTo({ top: 0, behavior: 'smooth' });
      // Then scroll to first error field after a delay
      setTimeout(() => {
        const firstErrorField = document.querySelector('.border-red-400');
        if (firstErrorField) {
          firstErrorField.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 500);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Status Banner when generating */}
      {isLoading && (
        <motion.div
          className="mb-6 bg-gradient-to-r from-blue-500 to-indigo-600 text-white p-6 rounded-2xl shadow-xl"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
        >
          <div className="flex items-center justify-center gap-4">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="text-3xl"
            >
              🤖
            </motion.div>
            <div>
              <div className="text-xl font-bold">AI is Working on Your PRD</div>
              <div className="text-blue-100">This will take 20-30 seconds. Please don't close this page.</div>
            </div>
          </div>
        </motion.div>
      )}
      
      <div className={`bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-10 border border-white/20 transition-opacity duration-300 ${isLoading ? 'opacity-60 pointer-events-none' : 'opacity-100'}`}>
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 px-6 py-3 mb-6 text-indigo-600 bg-indigo-50 hover:bg-indigo-100 rounded-xl font-semibold transition-all duration-200 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-indigo-200 shadow-sm hover:shadow-md"
            disabled={isLoading}
          >
            <span className="text-xl">←</span>
            <span>Back to Templates</span>
          </button>
          <h2 className="text-4xl font-bold text-gray-900 mb-3">
            {templateNames[templateType]} PRD
          </h2>
          <p className="text-lg text-gray-600">
            Fill in the details below to generate your comprehensive PRD. Required fields are marked with an asterisk (*).
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Validation Error Banner */}
          {showValidationError && Object.keys(errors).length > 0 && (
            <motion.div
              className="bg-red-50 border-2 border-red-400 rounded-xl p-6"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <div className="flex items-start gap-3">
                <span className="text-3xl">⚠️</span>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-red-900 mb-2">
                    Please Fix the Following Errors:
                  </h3>
                  <ul className="space-y-1 text-red-800">
                    {Object.entries(errors).map(([field, error]) => (
                      <li key={field} className="flex items-center gap-2">
                        <span className="text-red-500">•</span>
                        <span className="font-medium">{error}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          )}

          {/* Feature Name */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            <label className="block text-base font-semibold text-gray-800 mb-2">
              Feature Name *
            </label>
            <input
              type="text"
              value={formData.featureName}
              onChange={(e) => handleChange('featureName', e.target.value)}
              className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-4 focus:ring-indigo-200 focus:border-indigo-500 transition-all ${
                errors.featureName ? 'border-red-400 bg-red-50' : 'border-gray-200 hover:border-gray-300'
              }`}
              placeholder="e.g., Real-time Collaboration Dashboard"
              disabled={isLoading}
            />
            {errors.featureName && (
              <p className="mt-2 text-sm text-red-600 font-medium">{errors.featureName}</p>
            )}
            <p className="mt-2 text-sm text-gray-500">
              A clear, concise name for the feature or capability
            </p>
          </motion.div>

          {/* Problem Statement */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.15 }}
          >
            <label className="block text-base font-semibold text-gray-800 mb-2">
              Problem Statement *
            </label>
            <textarea
              value={formData.problemStatement}
              onChange={(e) => handleChange('problemStatement', e.target.value)}
              rows={4}
              className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-4 focus:ring-indigo-200 focus:border-indigo-500 transition-all resize-none ${
                errors.problemStatement ? 'border-red-400 bg-red-50' : 'border-gray-200 hover:border-gray-300'
              }`}
              placeholder="Describe the user pain or business problem this feature addresses..."
              disabled={isLoading}
            />
            {errors.problemStatement && (
              <p className="mt-2 text-sm text-red-600 font-medium">{errors.problemStatement}</p>
            )}
            <p className="mt-2 text-sm text-gray-500">
              What user pain or business problem are you solving? Include evidence if available.
            </p>
          </motion.div>

          {/* Target Persona */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.2 }}
          >
            <label className="block text-base font-semibold text-gray-800 mb-2">
              Target User Persona *
            </label>
            <textarea
              value={formData.targetPersona}
              onChange={(e) => handleChange('targetPersona', e.target.value)}
              rows={3}
              className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-4 focus:ring-indigo-200 focus:border-indigo-500 transition-all resize-none ${
                errors.targetPersona ? 'border-red-400 bg-red-50' : 'border-gray-200 hover:border-gray-300'
              }`}
              placeholder="e.g., Mid-level product managers at B2B SaaS companies who manage 2-3 features per quarter..."
              disabled={isLoading}
            />
            {errors.targetPersona && (
              <p className="mt-2 text-sm text-red-600 font-medium">{errors.targetPersona}</p>
            )}
            <p className="mt-2 text-sm text-gray-500">
              Who is this feature for? Include role, context, and key characteristics.
            </p>
          </motion.div>

          {/* Proposed Solution */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.25 }}
          >
            <label className="block text-base font-semibold text-gray-800 mb-2">
              Proposed Solution *
            </label>
            <textarea
              value={formData.proposedSolution}
              onChange={(e) => handleChange('proposedSolution', e.target.value)}
              rows={4}
              className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-4 focus:ring-indigo-200 focus:border-indigo-500 transition-all resize-none ${
                errors.proposedSolution ? 'border-red-400 bg-red-50' : 'border-gray-200 hover:border-gray-300'
              }`}
              placeholder="Describe the high-level solution approach, key capabilities, and user experience..."
              disabled={isLoading}
            />
            {errors.proposedSolution && (
              <p className="mt-2 text-sm text-red-600 font-medium">{errors.proposedSolution}</p>
            )}
            <p className="mt-2 text-sm text-gray-500">
              High-level description of your solution. What are the key capabilities?
            </p>
          </motion.div>

          {/* Success Metrics */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.3 }}
          >
            <label className="block text-base font-semibold text-gray-800 mb-2">
              Success Metrics *
            </label>
            <textarea
              value={formData.successMetrics}
              onChange={(e) => handleChange('successMetrics', e.target.value)}
              rows={3}
              className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-4 focus:ring-indigo-200 focus:border-indigo-500 transition-all resize-none ${
                errors.successMetrics ? 'border-red-400 bg-red-50' : 'border-gray-200 hover:border-gray-300'
              }`}
              placeholder="e.g., 30% reduction in task completion time, 50% user adoption in first quarter..."
              disabled={isLoading}
            />
            {errors.successMetrics && (
              <p className="mt-2 text-sm text-red-600 font-medium">{errors.successMetrics}</p>
            )}
            <p className="mt-2 text-sm text-gray-500">
              How will you measure success? Include specific, measurable targets.
            </p>
          </motion.div>

          {/* Constraints */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.35 }}
          >
            <label className="block text-base font-semibold text-gray-800 mb-2">
              Constraints *
            </label>
            <textarea
              value={formData.constraints}
              onChange={(e) => handleChange('constraints', e.target.value)}
              rows={3}
              className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-4 focus:ring-indigo-200 focus:border-indigo-500 transition-all resize-none ${
                errors.constraints ? 'border-red-400 bg-red-50' : 'border-gray-200 hover:border-gray-300'
              }`}
              placeholder="e.g., Must ship in Q1 2024, use existing authentication system, 2 engineers available..."
              disabled={isLoading}
            />
            {errors.constraints && (
              <p className="mt-2 text-sm text-red-600 font-medium">{errors.constraints}</p>
            )}
            <p className="mt-2 text-sm text-gray-500">
              Timeline, technical, resource, or other limitations
            </p>
          </motion.div>

          {/* Optional Fields Section */}
          <motion.div 
            className="border-t-2 border-dashed border-gray-300 pt-8"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.4 }}
          >
            <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl p-6 mb-6">
              <h3 className="text-xl font-bold text-gray-900 mb-2 flex items-center gap-2">
                <span>✨</span>
                <span>Optional Context</span>
              </h3>
              <p className="text-sm text-gray-600">
                Adding these details significantly improves the quality and relevance of your generated PRD
              </p>
            </div>
            <div className="space-y-6">
              {/* Competitive Context */}
              <div>
                <label className="block text-base font-semibold text-gray-800 mb-2">
                  Competitive Context
                </label>
                <textarea
                  value={formData.competitiveContext}
                  onChange={(e) => handleChange('competitiveContext', e.target.value)}
                  rows={3}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-indigo-200 focus:border-indigo-500 hover:border-gray-300 transition-all resize-none"
                  placeholder="How do competitors solve this? What makes your approach different?"
                  disabled={isLoading}
                />
              </div>

              {/* User Research */}
              <div>
                <label className="block text-base font-semibold text-gray-800 mb-2">
                  User Research Highlights
                </label>
                <textarea
                  value={formData.userResearch}
                  onChange={(e) => handleChange('userResearch', e.target.value)}
                  rows={3}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-indigo-200 focus:border-indigo-500 hover:border-gray-300 transition-all resize-none"
                  placeholder="Key insights from user interviews, surveys, or data analysis..."
                  disabled={isLoading}
                />
              </div>

              {/* Technical Considerations */}
              <div>
                <label className="block text-base font-semibold text-gray-800 mb-2">
                  Technical Considerations
                </label>
                <textarea
                  value={formData.technicalConsiderations}
                  onChange={(e) => handleChange('technicalConsiderations', e.target.value)}
                  rows={3}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-indigo-200 focus:border-indigo-500 hover:border-gray-300 transition-all resize-none"
                  placeholder="Architecture implications, technology stack, data requirements..."
                  disabled={isLoading}
                />
              </div>

              {/* Dependencies */}
              <div>
                <label className="block text-base font-semibold text-gray-800 mb-2">
                  Dependencies
                </label>
                <textarea
                  value={formData.dependencies}
                  onChange={(e) => handleChange('dependencies', e.target.value)}
                  rows={2}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-indigo-200 focus:border-indigo-500 hover:border-gray-300 transition-all resize-none"
                  placeholder="Other features, teams, or external factors this depends on..."
                  disabled={isLoading}
                />
              </div>

              {/* Open Questions */}
              <div>
                <label className="block text-base font-semibold text-gray-800 mb-2">
                  Open Questions
                </label>
                <textarea
                  value={formData.openQuestions}
                  onChange={(e) => handleChange('openQuestions', e.target.value)}
                  rows={2}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-indigo-200 focus:border-indigo-500 hover:border-gray-300 transition-all resize-none"
                  placeholder="Unresolved questions or areas that need further discussion..."
                  disabled={isLoading}
                />
              </div>
            </div>
          </motion.div>

          {/* Submit Button - Sticky at bottom with better spacing */}
          <motion.div 
            className="sticky bottom-0 -mx-10 -mb-10 mt-8 pt-6 px-10 pb-8 bg-gradient-to-t from-white via-white to-transparent border-t-2 border-gray-200"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.5 }}
          >
            <motion.button
              type="submit"
              className={`w-full px-8 py-5 text-white text-lg font-bold rounded-2xl transition-all duration-300 shadow-lg focus:outline-none focus:ring-4 focus:ring-indigo-300 relative overflow-hidden ${
                isLoading 
                  ? 'bg-gradient-to-r from-green-500 to-emerald-600 cursor-wait' 
                  : 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 hover:shadow-xl'
              }`}
              disabled={isLoading}
              whileHover={!isLoading ? { scale: 1.02 } : {}}
              whileTap={!isLoading ? { scale: 0.98 } : {}}
            >
              {isLoading && (
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                  animate={{
                    x: ['-100%', '200%'],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                />
              )}
              {isLoading ? (
                <span className="flex items-center justify-center gap-3 relative z-10">
                  <motion.svg 
                    className="h-6 w-6" 
                    viewBox="0 0 24 24"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                      fill="none"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </motion.svg>
                  <motion.span
                    animate={{ opacity: [1, 0.5, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    🤖 AI is Generating Your PRD...
                  </motion.span>
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2 relative z-10">
                  <motion.span
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    ✨
                  </motion.span>
                  <span>Generate PRD with AI</span>
                  <span>→</span>
                </span>
              )}
            </motion.button>
            <motion.p 
              className="text-center text-sm text-gray-600 mt-3 font-medium"
              animate={isLoading ? { opacity: [0.5, 1, 0.5] } : {}}
              transition={isLoading ? { duration: 2, repeat: Infinity } : {}}
            >
              {isLoading ? (
                <span className="text-green-600">⏳ Please wait 20-30 seconds while AI works its magic...</span>
              ) : (
                <span>Generation takes 20-30 seconds • Powered by AI</span>
              )}
            </motion.p>
          </motion.div>
        </form>
      </div>
    </div>
  );
}

