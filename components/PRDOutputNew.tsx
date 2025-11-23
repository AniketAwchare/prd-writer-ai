'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-hot-toast';
import { PRDSections, PRDFormData } from '@/types';
import Button from './ui/Button';
import Card from './ui/Card';
import ReactMarkdown from 'react-markdown';

interface PRDOutputProps {
  prd: PRDSections;
  formData: PRDFormData;
  generationTime: number | null;
  onStartOver: () => void;
  onRegenerateSection?: (section: keyof PRDSections) => void;
  isRegenerating?: boolean;
}

const sectionNames: Record<keyof PRDSections, string> = {
  overview: '1. Overview',
  problemStatement: '2. Problem Statement',
  goalsAndMetrics: '3. Goals & Metrics',
  targetPersonas: '4. Target Personas',
  proposedSolution: '5. Proposed Solution',
  requirements: '6. Requirements',
  technicalConsiderations: '7. Technical Considerations',
  launchPlan: '8. Launch Plan',
  risksAndMitigations: '9. Risks & Mitigations',
  timeline: '10. Timeline',
};

export default function PRDOutputNew({
  prd,
  formData,
  generationTime,
  onStartOver,
  onRegenerateSection,
  isRegenerating
}: PRDOutputProps) {
  const [activeSection, setActiveSection] = useState<keyof PRDSections>('overview');
  const [copiedSection, setCopiedSection] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const sectionRefs = useRef<Record<string, HTMLDivElement | null>>({});

  // Track which section is in viewport
  useEffect(() => {
    const handleScroll = () => {
      const sections = Object.keys(sectionNames) as (keyof PRDSections)[];
      
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        const element = sectionRefs.current[section];
        
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 150) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (section: keyof PRDSections) => {
    sectionRefs.current[section]?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
    setIsMobileMenuOpen(false);
  };

  const copyToClipboard = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedSection(label);
      toast.success(`${label} copied to clipboard!`, {
        duration: 2000,
        position: 'bottom-center',
      });
      setTimeout(() => setCopiedSection(null), 2000);
    } catch (error) {
      toast.error('Failed to copy to clipboard');
    }
  };

  const copyAll = async () => {
    const fullPRD = Object.entries(prd)
      .map(([key, value]) => `${sectionNames[key as keyof PRDSections]}\n\n${value}`)
      .join('\n\n---\n\n');
    
    await copyToClipboard(fullPRD, 'Full PRD');
  };

  const downloadMarkdown = () => {
    const fullPRD = Object.entries(prd)
      .map(([key, value]) => `# ${sectionNames[key as keyof PRDSections]}\n\n${value}`)
      .join('\n\n---\n\n');
    
    const blob = new Blob([fullPRD], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${formData.featureName.replace(/\s+/g, '-').toLowerCase()}-prd.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    toast.success('PRD downloaded as Markdown!', {
      duration: 2000,
      position: 'bottom-center',
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Sticky Top Action Bar */}
      <motion.div
        className="sticky top-20 z-30 glass border border-gray-200 dark:border-gray-700 rounded-xl shadow-lg p-4 mb-8 -mx-4 sm:mx-0"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Button
            variant="ghost"
            size="sm"
            onClick={onStartOver}
            className="flex items-center gap-2"
          >
            <span>←</span>
            <span>Generate Another PRD</span>
          </Button>
          
          <div className="flex items-center gap-2">
            <Button
              variant="secondary"
              size="sm"
              onClick={copyAll}
              className="flex items-center gap-2"
            >
              <span>📋</span>
              <span className="hidden sm:inline">Copy All</span>
            </Button>
            <Button
              variant="secondary"
              size="sm"
              onClick={downloadMarkdown}
              className="flex items-center gap-2"
            >
              <span>⬇</span>
              <span className="hidden sm:inline">Download</span>
            </Button>
          </div>
        </div>
      </motion.div>

      {/* Mobile Menu Toggle */}
      <div className="lg:hidden mb-4">
        <Button
          variant="secondary"
          size="sm"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="w-full justify-between"
        >
          <span>{sectionNames[activeSection]}</span>
          <span>{isMobileMenuOpen ? '▲' : '▼'}</span>
        </Button>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Navigation */}
        <motion.aside
          className={`lg:w-1/4 lg:sticky lg:top-36 lg:h-fit ${
            isMobileMenuOpen ? 'block' : 'hidden lg:block'
          }`}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <Card className="p-6">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
              PRD Sections
            </h3>
            <nav className="space-y-1">
              {(Object.keys(sectionNames) as (keyof PRDSections)[]).map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-200 ${
                    activeSection === section
                      ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md font-semibold'
                      : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  {sectionNames[section]}
                </button>
              ))}
            </nav>
          </Card>
        </motion.aside>

        {/* Content Area */}
        <div className="lg:w-3/4 space-y-6">
          {(Object.keys(prd) as (keyof PRDSections)[]).map((section, index) => (
            <motion.div
              key={section}
              ref={(el) => (sectionRefs.current[section] = el)}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card className="p-8 group hover:shadow-xl transition-shadow duration-300">
                {/* Section Header */}
                <div className="flex items-start justify-between mb-6">
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                    {sectionNames[section]}
                  </h2>
                  
                  {/* Action Buttons */}
                  <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <button
                      onClick={() => copyToClipboard(prd[section], sectionNames[section])}
                      className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                      title="Copy section"
                    >
                      {copiedSection === sectionNames[section] ? (
                        <motion.span
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="text-green-600 text-xl"
                        >
                          ✓
                        </motion.span>
                      ) : (
                        <span className="text-gray-600 dark:text-gray-400">📋</span>
                      )}
                    </button>
                    
                    {onRegenerateSection && (
                      <button
                        onClick={() => onRegenerateSection(section)}
                        disabled={isRegenerating}
                        className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors disabled:opacity-50"
                        title="Regenerate section"
                      >
                        <span className={`text-gray-600 dark:text-gray-400 ${isRegenerating ? 'animate-spin' : ''}`}>
                          🔄
                        </span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Section Content */}
                <div className="prose dark:prose-invert max-w-none prose-headings:text-gray-900 dark:prose-headings:text-white prose-p:text-gray-700 dark:prose-p:text-gray-300 prose-a:text-indigo-600 dark:prose-a:text-indigo-400 prose-strong:text-gray-900 dark:prose-strong:text-white prose-ul:text-gray-700 dark:prose-ul:text-gray-300 prose-ol:text-gray-700 dark:prose-ol:text-gray-300">
                  <ReactMarkdown>{prd[section]}</ReactMarkdown>
                </div>
              </Card>
            </motion.div>
          ))}

          {/* Generation Metadata */}
          <motion.div
            className="text-center py-8 text-sm text-gray-500 dark:text-gray-400"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            {generationTime && (
              <p className="mb-2">
                ✨ Generated in <span className="font-bold">{generationTime.toFixed(2)}s</span>
              </p>
            )}
            <p>Powered by AI • Ready to ship 🚀</p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

