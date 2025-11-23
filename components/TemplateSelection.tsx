'use client';

import { motion } from 'framer-motion';
import { TemplateType } from '@/types';

interface TemplateSelectionProps {
  onSelect: (template: TemplateType) => void;
}

const templates = [
  {
    id: 'feature_launch' as TemplateType,
    name: 'Feature Launch',
    description: 'New product capabilities or enhancements',
    icon: '🚀',
    color: 'from-blue-500 to-indigo-600',
    borderColor: 'border-blue-200 hover:border-blue-400',
    bgColor: 'hover:bg-blue-50',
    examples: 'New dashboard, user analytics, advanced search',
  },
  {
    id: 'platform_capability' as TemplateType,
    name: 'Platform Capability',
    description: 'APIs, SDKs, infrastructure, developer tools',
    icon: '⚙️',
    color: 'from-purple-500 to-pink-600',
    borderColor: 'border-purple-200 hover:border-purple-400',
    bgColor: 'hover:bg-purple-50',
    examples: 'REST API, webhooks, integration framework',
  },
  {
    id: 'integration' as TemplateType,
    name: 'Integration',
    description: 'Third-party integrations, connectors, partnerships',
    icon: '🔗',
    color: 'from-green-500 to-emerald-600',
    borderColor: 'border-green-200 hover:border-green-400',
    bgColor: 'hover:bg-green-50',
    examples: 'Slack integration, Salesforce connector, OAuth provider',
  },
  {
    id: 'experiment' as TemplateType,
    name: 'Experiment',
    description: 'A/B tests, feature flags, validation experiments',
    icon: '🧪',
    color: 'from-orange-500 to-red-600',
    borderColor: 'border-orange-200 hover:border-orange-400',
    bgColor: 'hover:bg-orange-50',
    examples: 'Onboarding A/B test, pricing experiment, feature toggle',
  },
];

export default function TemplateSelection({ onSelect }: TemplateSelectionProps) {
  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-10 mb-8 border border-white/20">
        <div className="text-center mb-10">
          <h2 className="text-4xl font-bold text-gray-900 mb-3">
            Choose Your PRD Template
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Select the template type that best matches your project. Each template is optimized 
            for specific use cases and will guide you through the appropriate questions.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {templates.map((template, index) => (
            <motion.button
              key={template.id}
              onClick={() => onSelect(template.id)}
              className={`group relative text-left p-8 rounded-2xl border-2 ${template.borderColor} ${template.bgColor} transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-offset-2 focus:ring-indigo-300 shadow-lg hover:shadow-2xl`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${template.color} opacity-10 rounded-full blur-2xl group-hover:opacity-20 transition-opacity"></div>
              <div className="relative">
                <div className="flex items-start gap-4 mb-4">
                  <div className={`text-5xl flex-shrink-0 p-4 rounded-xl bg-gradient-to-br ${template.color} bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300`}>
                    <span className="block" style={{ WebkitTextFillColor: 'transparent' }}>{template.icon}</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-indigo-700 transition-colors">
                      {template.name}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {template.description}
                    </p>
                  </div>
                </div>
                <div className="pl-20">
                  <div className="inline-block px-4 py-2 bg-gray-50 rounded-lg border border-gray-200">
                    <p className="text-sm text-gray-700">
                      <span className="font-semibold text-gray-900">Examples:</span> {template.examples}
                    </p>
                  </div>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Benefits Section */}
      <div className="grid md:grid-cols-3 gap-6 text-center">
        {[
          { icon: '⚡', title: 'Save 4+ Hours', description: 'Generate comprehensive PRDs in under 30 minutes instead of hours of writing' },
          { icon: '📋', title: 'Complete Structure', description: 'All 10 essential sections included: overview, goals, requirements, and more' },
          { icon: '✨', title: 'AI-Powered', description: 'Advanced AI transforms your inputs into professional documentation' },
        ].map((benefit, index) => (
          <motion.div
            key={index}
            className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-8 border border-white/20 hover:shadow-xl transition-shadow"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
            whileHover={{ y: -5 }}
          >
            <motion.div 
              className="text-4xl mb-4"
              whileHover={{ scale: 1.2, rotate: 5 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              {benefit.icon}
            </motion.div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">{benefit.title}</h3>
            <p className="text-gray-600 leading-relaxed">
              {benefit.description}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

