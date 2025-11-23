'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import ReactMarkdown from 'react-markdown';
import { PRDSections, PRDFormData } from '@/types';

interface PRDOutputProps {
  prd: PRDSections;
  formData: PRDFormData;
  generationTime: number;
  onStartOver: () => void;
  onRegenerateSection: (sectionName: keyof PRDSections, additionalContext: string) => void;
  isRegenerating: boolean;
}

const sectionTitles: Record<keyof PRDSections, string> = {
  overview: '1. Overview',
  problemStatement: '2. Problem Statement',
  goalsAndMetrics: '3. Goals and Success Metrics',
  personasAndUseCases: '4. User Personas and Use Cases',
  proposedSolution: '5. Proposed Solution',
  requirements: '6. Requirements',
  technicalConsiderations: '7. Technical Considerations',
  launchPlan: '8. Launch Plan',
  risksAndMitigations: '9. Risks and Mitigations',
  timeline: '10. Timeline and Milestones',
};

export default function PRDOutput({
  prd,
  formData,
  generationTime,
  onStartOver,
  onRegenerateSection,
  isRegenerating,
}: PRDOutputProps) {
  const [copiedSection, setCopiedSection] = useState<string | null>(null);
  const [regeneratingSection, setRegeneratingSection] = useState<keyof PRDSections | null>(null);
  const [additionalContext, setAdditionalContext] = useState('');

  const handleCopyToClipboard = async (content: string, sectionName?: string) => {
    try {
      await navigator.clipboard.writeText(content);
      setCopiedSection(sectionName || 'full');
      toast.success(sectionName ? '📋 Section copied!' : '📋 Full PRD copied to clipboard!', {
        duration: 2000,
      });
      setTimeout(() => setCopiedSection(null), 2000);
    } catch (error) {
      console.error('Failed to copy:', error);
      toast.error('Failed to copy to clipboard', {
        duration: 3000,
      });
    }
  };

  const handleDownloadMarkdown = () => {
    const fullPRD = Object.entries(sectionTitles)
      .map(([key, title]) => {
        const content = prd[key as keyof PRDSections];
        return `# ${title}\n\n${content}\n\n---\n`;
      })
      .join('\n');

    const blob = new Blob([fullPRD], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${formData.featureName.replace(/[^a-z0-9]/gi, '-').toLowerCase()}-prd.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success('⬇️ PRD downloaded successfully!', {
      duration: 2000,
    });
  };

  const handleRegenerateClick = (sectionName: keyof PRDSections) => {
    if (regeneratingSection === sectionName) {
      setRegeneratingSection(null);
      setAdditionalContext('');
    } else {
      setRegeneratingSection(sectionName);
      setAdditionalContext('');
    }
  };

  const handleRegenerateSubmit = (sectionName: keyof PRDSections) => {
    onRegenerateSection(sectionName, additionalContext);
    setRegeneratingSection(null);
    setAdditionalContext('');
  };

  const getFullPRDText = () => {
    return Object.entries(sectionTitles)
      .map(([key, title]) => {
        const content = prd[key as keyof PRDSections];
        return `# ${title}\n\n${content}\n\n---\n`;
      })
      .join('\n');
  };

  return (
    <div className="max-w-6xl mx-auto">
      {/* Stats Bar */}
      <motion.div 
        className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-8 mb-8 border border-white/20 flex flex-wrap items-center justify-between gap-6"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="flex items-center gap-8">
          <div>
            <div className="text-sm font-medium text-gray-600 mb-1">Generation Time</div>
            <div className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              {(generationTime / 1000).toFixed(1)}s
            </div>
          </div>
          <div className="h-16 w-px bg-gray-200" />
          <div>
            <div className="text-sm font-medium text-gray-600 mb-1">Status</div>
            <div className="text-xl font-bold text-green-600 flex items-center gap-2">
              <span className="text-2xl">✓</span>
              <span>Complete</span>
            </div>
          </div>
        </div>
        <div className="flex gap-3">
          <motion.button
            onClick={() => handleCopyToClipboard(getFullPRDText())}
            className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 flex items-center gap-2 font-semibold shadow-md hover:shadow-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {copiedSection === 'full' ? '✓ Copied!' : '📋 Copy All'}
          </motion.button>
          <motion.button
            onClick={handleDownloadMarkdown}
            className="px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl hover:from-green-700 hover:to-emerald-700 transition-all duration-300 flex items-center gap-2 font-semibold shadow-md hover:shadow-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            ⬇️ Download
          </motion.button>
          <motion.button
            onClick={onStartOver}
            className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 hover:border-gray-400 transition-all duration-300 font-semibold"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Start Over
          </motion.button>
        </div>
      </motion.div>

      {/* PRD Content */}
      <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl overflow-hidden border border-white/20">
        <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 p-10 text-white">
          <h1 className="text-4xl font-extrabold mb-3">{formData.featureName}</h1>
          <p className="text-indigo-100 text-lg font-medium">Product Requirements Document</p>
          <p className="text-indigo-200 text-sm mt-2">Generated by AI</p>
        </div>

        <div className="p-10">
          {Object.entries(sectionTitles).map(([key, title]) => {
            const sectionKey = key as keyof PRDSections;
            const content = prd[sectionKey];
            const isRegenerating = regeneratingSection === sectionKey;

            return (
              <div key={key} className="mb-12 last:mb-0">
                <div className="flex items-center justify-between mb-6 pb-4 border-b-2 border-gradient-to-r from-indigo-200 via-purple-200 to-pink-200">
                  <h2 className="text-3xl font-extrabold text-gray-900">{title}</h2>
                  <div className="flex gap-3">
                    <button
                      onClick={() => handleCopyToClipboard(content, sectionKey)}
                      className="px-4 py-2 text-sm font-semibold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 rounded-lg transition-all duration-200 hover:scale-105"
                      disabled={isRegenerating}
                    >
                      {copiedSection === sectionKey ? '✓ Copied' : '📋 Copy'}
                    </button>
                    <button
                      onClick={() => handleRegenerateClick(sectionKey)}
                      className="px-4 py-2 text-sm font-semibold text-purple-600 bg-purple-50 hover:bg-purple-100 rounded-lg transition-all duration-200 hover:scale-105"
                      disabled={isRegenerating && isRegenerating}
                    >
                      {isRegenerating ? 'Cancel' : '🔄 Regenerate'}
                    </button>
                  </div>
                </div>

                {isRegenerating && (
                  <div className="mb-6 p-6 bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl border-2 border-purple-200">
                    <label className="block text-base font-bold text-gray-800 mb-3">
                      Additional Context (optional)
                    </label>
                    <textarea
                      value={additionalContext}
                      onChange={(e) => setAdditionalContext(e.target.value)}
                      placeholder="Add any additional context or guidance for regenerating this section..."
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl mb-4 focus:ring-4 focus:ring-purple-200 focus:border-purple-500 transition-all resize-none"
                      rows={3}
                    />
                    <div className="flex gap-3">
                      <button
                        onClick={() => handleRegenerateSubmit(sectionKey)}
                        className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-xl hover:from-purple-700 hover:to-pink-700 transition-all duration-300 disabled:from-gray-400 disabled:to-gray-500 shadow-md hover:shadow-lg"
                        disabled={isRegenerating}
                      >
                        {isRegenerating ? 'Regenerating...' : 'Regenerate Section'}
                      </button>
                      <button
                        onClick={() => handleRegenerateClick(sectionKey)}
                        className="px-6 py-3 border-2 border-gray-300 text-gray-700 font-semibold rounded-xl hover:bg-gray-50 hover:border-gray-400 transition-all duration-300"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}

                <div className="prose prose-indigo max-w-none prose-headings:text-gray-900 prose-p:text-gray-700 prose-strong:text-gray-900">
                  <ReactMarkdown>{content}</ReactMarkdown>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer Actions */}
      <div className="mt-8 text-center">
        <button
          onClick={onStartOver}
          className="inline-flex items-center gap-2 px-8 py-4 bg-white/80 backdrop-blur-sm border-2 border-indigo-300 text-indigo-600 hover:bg-indigo-50 hover:border-indigo-400 rounded-2xl font-bold text-lg transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-105"
        >
          <span className="text-xl">←</span>
          <span>Generate Another PRD</span>
        </button>
      </div>
    </div>
  );
}

