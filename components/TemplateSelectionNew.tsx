'use client';

import { motion } from 'framer-motion';
import { TemplateType } from '@/types';
import Card from './ui/Card';
import Badge from './ui/Badge';

interface TemplateSelectionProps {
  onSelect: (template: TemplateType) => void;
}

const templates = [
  {
    id: 'feature_launch' as TemplateType,
    name: 'Feature Launch',
    description: 'New product capabilities or enhancements',
    icon: '⚡',
    gradient: 'from-blue-500 to-cyan-500',
    examples: ['New dashboard', 'User analytics', 'Advanced search'],
  },
  {
    id: 'platform_capability' as TemplateType,
    name: 'Platform Capability',
    description: 'APIs, SDKs, infrastructure, developer tools',
    icon: '🔌',
    gradient: 'from-purple-500 to-pink-500',
    examples: ['REST API', 'Webhooks', 'Integration framework'],
  },
  {
    id: 'integration' as TemplateType,
    name: 'Integration',
    description: 'Third-party integrations, connectors, partnerships',
    icon: '🔗',
    gradient: 'from-emerald-500 to-teal-500',
    examples: ['Slack integration', 'Salesforce connector', 'OAuth provider'],
  },
  {
    id: 'experiment' as TemplateType,
    name: 'Experiment',
    description: 'A/B tests, feature flags, validation experiments',
    icon: '🧪',
    gradient: 'from-orange-500 to-red-500',
    examples: ['Onboarding A/B test', 'Pricing experiment', 'Feature toggle'],
  },
];

const stats = [
  { icon: '⚡', label: 'Save 4+ Hours', description: 'Generate in minutes' },
  { icon: '📋', label: 'Complete Structure', description: '10 essential sections' },
  { icon: '✨', label: 'AI-Powered', description: 'Advanced AI generation' },
];

export default function TemplateSelectionNew({ onSelect }: TemplateSelectionProps) {
  return (
    <div className="min-h-screen pt-24 pb-16">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Main Heading */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 tracking-tighter">
            <span className="block bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Generate Product Requirements
            </span>
            <span className="block bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Documents in Minutes
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 mb-12 max-w-3xl mx-auto font-medium">
            AI-powered PRD generation for product managers who ship fast
          </p>

          {/* Stats Badges */}
          <div className="flex flex-wrap items-center justify-center gap-4 mb-16">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.2 + index * 0.1 }}
              >
                <div className="glass border border-gray-200 dark:border-gray-700 rounded-full px-6 py-3 shadow-lg">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{stat.icon}</span>
                    <div className="text-left">
                      <div className="font-bold text-gray-900 dark:text-white text-sm">
                        {stat.label}
                      </div>
                      <div className="text-xs text-gray-600 dark:text-gray-400">
                        {stat.description}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Template Selection */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <h2 className="text-3xl font-bold text-center mb-4 text-gray-900 dark:text-white">
            Choose Your PRD Template
          </h2>
          <p className="text-center text-gray-600 dark:text-gray-400 mb-12 text-lg">
            Select the template that best matches your project type
          </p>

          {/* Template Cards Grid */}
          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {templates.map((template, index) => (
              <motion.div
                key={template.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                whileHover={{ y: -8 }}
                onClick={() => onSelect(template.id)}
                className="group cursor-pointer"
              >
                <div className="relative h-full bg-white dark:bg-gray-800 rounded-2xl border-2 border-gray-200 dark:border-gray-700 hover:border-indigo-500 dark:hover:border-indigo-400 transition-all duration-300 shadow-lg hover:shadow-2xl overflow-hidden">
                  {/* Gradient Accent */}
                  <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${template.gradient}`} />
                  
                  {/* Card Content */}
                  <div className="p-8">
                    {/* Icon and Title */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-4">
                        <div className={`text-5xl p-4 rounded-2xl bg-gradient-to-br ${template.gradient} bg-opacity-10`}>
                          {template.icon}
                        </div>
                        <div>
                          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                            {template.name}
                          </h3>
                          <p className="text-gray-600 dark:text-gray-400 text-sm">
                            {template.description}
                          </p>
                        </div>
                      </div>
                      
                      {/* Arrow */}
                      <motion.div
                        className="text-indigo-600 dark:text-indigo-400"
                        initial={{ x: 0 }}
                        whileHover={{ x: 4 }}
                        transition={{ duration: 0.2 }}
                      >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </motion.div>
                    </div>

                    {/* Examples */}
                    <div className="mt-6">
                      <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
                        Examples:
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {template.examples.map((example, idx) => (
                          <Badge key={idx} variant="default" size="sm">
                            {example}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Hover Gradient Overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${template.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Trust Signal / Footer */}
        <motion.div
          className="text-center mt-16 pt-8 border-t border-gray-200 dark:border-gray-800"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            Trusted by product managers at innovative companies worldwide
          </p>
        </motion.div>
      </div>
    </div>
  );
}

