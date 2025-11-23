'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TemplateType, PRDFormData } from '@/types';
import Button from './ui/Button';
import Input from './ui/Input';
import Badge from './ui/Badge';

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

const templateIcons = {
  feature_launch: '⚡',
  platform_capability: '🔌',
  integration: '🔗',
  experiment: '🧪',
};

export default function PRDFormNew({ templateType, onSubmit, onBack, isLoading }: PRDFormProps) {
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
    if (showValidationError) {
      setShowValidationError(false);
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof PRDFormData, string>> = {};

    if (!formData.featureName?.trim()) {
      newErrors.featureName = 'Feature name is required';
    }
    if (!formData.problemStatement?.trim() || formData.problemStatement.trim().length < 20) {
      newErrors.problemStatement = `Min 20 characters required (${formData.problemStatement?.trim().length || 0}/20)`;
    }
    if (!formData.targetPersona?.trim() || formData.targetPersona.trim().length < 10) {
      newErrors.targetPersona = `Min 10 characters required (${formData.targetPersona?.trim().length || 0}/10)`;
    }
    if (!formData.proposedSolution?.trim() || formData.proposedSolution.trim().length < 20) {
      newErrors.proposedSolution = `Min 20 characters required (${formData.proposedSolution?.trim().length || 0}/20)`;
    }
    if (!formData.successMetrics?.trim() || formData.successMetrics.trim().length < 10) {
      newErrors.successMetrics = `Min 10 characters required (${formData.successMetrics?.trim().length || 0}/10)`;
    }
    if (!formData.constraints?.trim() || formData.constraints.trim().length < 10) {
      newErrors.constraints = `Min 10 characters required (${formData.constraints?.trim().length || 0}/10)`;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      setShowValidationError(false);
      onSubmit(formData as PRDFormData);
    } else {
      setShowValidationError(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <motion.div
        className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 mb-6"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <button onClick={onBack} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
          Home
        </button>
        <span>→</span>
        <span className="text-gray-900 dark:text-white font-medium">Input Form</span>
      </motion.div>

      {/* Progress Indicator */}
      <motion.div
        className="mb-8"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <div className="flex items-center gap-2 mb-2">
          <Badge variant="info" size="sm">Step 1 of 2</Badge>
          <span className="text-sm text-gray-600 dark:text-gray-400">Provide Context</span>
        </div>
        <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-indigo-600 to-purple-600"
            initial={{ width: 0 }}
            animate={{ width: '50%' }}
            transition={{ duration: 0.6, delay: 0.2 }}
          />
        </div>
      </motion.div>

      {/* Form Card */}
      <motion.div
        className="glass border border-gray-200 dark:border-gray-700 rounded-2xl shadow-xl p-8 md:p-12"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-4xl">{templateIcons[templateType]}</span>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                {templateNames[templateType]} PRD
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-1">
                Fill in the details to generate your comprehensive PRD
              </p>
            </div>
          </div>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={onBack}
            disabled={isLoading}
            className="!px-4"
          >
            <span className="flex items-center gap-2">
              <span>←</span>
              <span>Back to Templates</span>
            </span>
          </Button>
        </div>

        {/* Validation Error Banner */}
        <AnimatePresence>
          {showValidationError && Object.keys(errors).length > 0 && (
            <motion.div
              className="bg-red-50 dark:bg-red-900/20 border-2 border-red-400 dark:border-red-700 rounded-xl p-6 mb-8"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
            >
              <div className="flex items-start gap-3">
                <span className="text-2xl">⚠️</span>
                <div>
                  <h3 className="text-lg font-bold text-red-900 dark:text-red-200 mb-2">
                    Please fix the following errors:
                  </h3>
                  <ul className="space-y-1">
                    {Object.entries(errors).map(([field, error]) => (
                      <li key={field} className="text-sm text-red-800 dark:text-red-300 flex items-center gap-2">
                        <span className="text-red-500">•</span>
                        <span className="font-medium">{error}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Required Fields */}
          <div className="space-y-6">
            <div className="pb-4 border-b border-gray-200 dark:border-gray-700">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                Required Information
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                These fields are necessary for generating your PRD
              </p>
            </div>

            <Input
              label="Feature Name"
              name="featureName"
              value={formData.featureName || ''}
              onChange={(value) => handleChange('featureName', value)}
              placeholder="e.g., Real-time Collaboration Dashboard"
              error={errors.featureName}
              helpText="A clear, concise name for your feature"
              required
              disabled={isLoading}
            />

            <Input
              label="Problem Statement"
              name="problemStatement"
              type="textarea"
              rows={4}
              value={formData.problemStatement || ''}
              onChange={(value) => handleChange('problemStatement', value)}
              placeholder="Describe the user pain or business problem this feature addresses..."
              error={errors.problemStatement}
              helpText="What user pain or business problem are you solving?"
              required
              disabled={isLoading}
              showCharCount
              maxLength={500}
            />

            <Input
              label="Target User Persona"
              name="targetPersona"
              type="textarea"
              rows={3}
              value={formData.targetPersona || ''}
              onChange={(value) => handleChange('targetPersona', value)}
              placeholder="e.g., Mid-level product managers at B2B SaaS companies..."
              error={errors.targetPersona}
              helpText="Who is this feature for?"
              required
              disabled={isLoading}
            />

            <Input
              label="Proposed Solution"
              name="proposedSolution"
              type="textarea"
              rows={4}
              value={formData.proposedSolution || ''}
              onChange={(value) => handleChange('proposedSolution', value)}
              placeholder="Describe your high-level solution approach..."
              error={errors.proposedSolution}
              helpText="What are the key capabilities?"
              required
              disabled={isLoading}
              showCharCount
              maxLength={500}
            />

            <Input
              label="Success Metrics"
              name="successMetrics"
              type="textarea"
              rows={3}
              value={formData.successMetrics || ''}
              onChange={(value) => handleChange('successMetrics', value)}
              placeholder="e.g., 30% reduction in task completion time, 50% user adoption..."
              error={errors.successMetrics}
              helpText="How will you measure success?"
              required
              disabled={isLoading}
            />

            <Input
              label="Constraints"
              name="constraints"
              type="textarea"
              rows={3}
              value={formData.constraints || ''}
              onChange={(value) => handleChange('constraints', value)}
              placeholder="e.g., Must ship in Q1 2024, use existing auth system..."
              error={errors.constraints}
              helpText="Timeline, technical, or resource limitations"
              required
              disabled={isLoading}
            />
          </div>

          {/* Optional Fields */}
          <div className="space-y-6 pt-6 border-t border-gray-200 dark:border-gray-700">
            <div className="pb-4">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                Optional Context
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Additional details to enhance the quality of your PRD
              </p>
            </div>

            <Input
              label="Competitive Context"
              name="competitiveContext"
              type="textarea"
              rows={3}
              value={formData.competitiveContext || ''}
              onChange={(value) => handleChange('competitiveContext', value)}
              placeholder="How do competitors solve this? What makes your approach different?"
              disabled={isLoading}
            />

            <Input
              label="User Research Highlights"
              name="userResearch"
              type="textarea"
              rows={3}
              value={formData.userResearch || ''}
              onChange={(value) => handleChange('userResearch', value)}
              placeholder="Key insights from user interviews, surveys, or data analysis..."
              disabled={isLoading}
            />

            <Input
              label="Technical Considerations"
              name="technicalConsiderations"
              type="textarea"
              rows={3}
              value={formData.technicalConsiderations || ''}
              onChange={(value) => handleChange('technicalConsiderations', value)}
              placeholder="Architecture implications, technology stack, data requirements..."
              disabled={isLoading}
            />

            <Input
              label="Dependencies"
              name="dependencies"
              type="textarea"
              rows={2}
              value={formData.dependencies || ''}
              onChange={(value) => handleChange('dependencies', value)}
              placeholder="Other features, teams, or external factors this depends on..."
              disabled={isLoading}
            />

            <Input
              label="Open Questions"
              name="openQuestions"
              type="textarea"
              rows={2}
              value={formData.openQuestions || ''}
              onChange={(value) => handleChange('openQuestions', value)}
              placeholder="Unresolved questions or areas that need further discussion..."
              disabled={isLoading}
            />
          </div>

          {/* Submit Button */}
          <div className="pt-6">
            <Button
              type="submit"
              variant="primary"
              size="lg"
              disabled={isLoading}
              loading={isLoading}
              className="w-full"
            >
              {isLoading ? (
                'Generating Your PRD...'
              ) : (
                <span className="flex items-center justify-center gap-2">
                  <span>✨</span>
                  <span>Generate PRD with AI</span>
                  <span>→</span>
                </span>
              )}
            </Button>
            <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-3">
              {isLoading ? 'This will take 20-30 seconds...' : 'Generation takes 20-30 seconds • Powered by AI'}
            </p>
          </div>
        </form>
      </motion.div>
    </div>
  );
}

