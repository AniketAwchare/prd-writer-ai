'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import toast, { Toaster } from 'react-hot-toast';
import Navigation from '@/components/Navigation';
import TemplateSelectionNew from '@/components/TemplateSelectionNew';
import PRDFormNew from '@/components/PRDFormNew';
import PRDOutputNew from '@/components/PRDOutputNew';
import LoadingProgress from '@/components/LoadingProgress';
import { TemplateType, PRDFormData, PRDSections } from '@/types';

export default function Home() {
  const [step, setStep] = useState<'template' | 'form' | 'output'>('template');
  const [selectedTemplate, setSelectedTemplate] = useState<TemplateType | null>(null);
  const [generatedPRD, setGeneratedPRD] = useState<PRDSections | null>(null);
  const [formData, setFormData] = useState<PRDFormData | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationTime, setGenerationTime] = useState<number>(0);

  const handleTemplateSelect = (template: TemplateType) => {
    setSelectedTemplate(template);
    setStep('form');
  };

  const handleFormSubmit = async (data: PRDFormData) => {
    setIsGenerating(true);
    setFormData(data);
    
    const generatingToast = toast.loading(
      '🤖 AI is analyzing your inputs and generating PRD...', 
      {
        duration: Infinity,
        style: {
          background: '#EFF6FF',
          color: '#1E40AF',
          fontWeight: '600',
          borderLeft: '4px solid #3B82F6',
        },
      }
    );
    
    try {
      const response = await fetch('/api/generate-prd', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Failed to generate PRD');
      }

      setGeneratedPRD(result.prd);
      setGenerationTime(result.generationTimeMs);
      toast.success(
        `✨ Success! Your PRD has been generated in ${(result.generationTimeMs / 1000).toFixed(1)} seconds!`, 
        { 
          id: generatingToast,
          duration: 5000,
          style: {
            background: '#ECFDF5',
            color: '#065F46',
            fontWeight: '600',
            borderLeft: '4px solid #10B981',
          },
        }
      );
      setStep('output');
    } catch (error: any) {
      console.error('Error generating PRD:', error);
      
      let errorMessage = '❌ Failed to generate PRD. ';
      if (error.message.includes('API key')) {
        errorMessage += 'Invalid API key. Please check your configuration.';
      } else if (error.message.includes('rate limit')) {
        errorMessage += 'Rate limit exceeded. Please try again in a moment.';
      } else if (error.message.includes('network')) {
        errorMessage += 'Network error. Please check your connection.';
      } else {
        errorMessage += error.message || 'Please try again or contact support.';
      }
      
      toast.error(errorMessage, { 
        id: generatingToast,
        duration: 8000,
        style: {
          background: '#FEF2F2',
          color: '#991B1B',
          fontWeight: '600',
          borderLeft: '4px solid #EF4444',
        },
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleStartOver = () => {
    setStep('template');
    setSelectedTemplate(null);
    setGeneratedPRD(null);
    setFormData(null);
    setGenerationTime(0);
  };

  const handleRegenerateSection = async (
    sectionName: keyof PRDSections,
    additionalContext: string
  ) => {
    if (!generatedPRD || !formData) return;

    setIsGenerating(true);
    const regeneratingToast = toast.loading('🔄 Regenerating section with AI...', {
      duration: Infinity,
      style: {
        background: '#F3E8FF',
        color: '#6B21A8',
        fontWeight: '600',
        borderLeft: '4px solid #A855F7',
      },
    });
    
    try {
      const response = await fetch('/api/regenerate-section', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          sectionName,
          additionalContext,
          currentPRD: generatedPRD,
          originalFormData: formData,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Failed to regenerate section');
      }

      setGeneratedPRD({
        ...generatedPRD,
        [sectionName]: result.section,
      });
      toast.success('✨ Section successfully regenerated!', { 
        id: regeneratingToast,
        duration: 3000,
        style: {
          background: '#ECFDF5',
          color: '#065F46',
          fontWeight: '600',
          borderLeft: '4px solid #10B981',
        },
      });
    } catch (error: any) {
      console.error('Error regenerating section:', error);
      toast.error(`❌ Failed to regenerate: ${error.message || 'Please try again.'}`, { 
        id: regeneratingToast,
        duration: 6000,
        style: {
          background: '#FEF2F2',
          color: '#991B1B',
          fontWeight: '600',
          borderLeft: '4px solid #EF4444',
        },
      });
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-gray-50 dark:from-gray-950 dark:to-gray-900 relative overflow-hidden">
      {/* Navigation */}
      <Navigation />
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-30 dark:opacity-20">
        <motion.div
          className="absolute top-20 left-10 w-72 h-72 bg-indigo-400 dark:bg-indigo-600 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-3xl"
          animate={{
            x: [0, 100, 0],
            y: [0, 50, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute top-40 right-10 w-72 h-72 bg-purple-400 dark:bg-purple-600 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-3xl"
          animate={{
            x: [0, -100, 0],
            y: [0, 100, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute -bottom-20 left-1/3 w-72 h-72 bg-pink-400 dark:bg-pink-600 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-3xl"
          animate={{
            x: [0, 50, 0],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      <Toaster 
        position="top-center"
        toastOptions={{
          duration: 5000,
          style: {
            background: '#fff',
            color: '#333',
            fontWeight: '600',
            borderRadius: '16px',
            padding: '20px 28px',
            boxShadow: '0 20px 60px rgba(0,0,0,0.25)',
            fontSize: '16px',
            maxWidth: '600px',
            border: '2px solid rgba(0,0,0,0.1)',
          },
          success: {
            iconTheme: {
              primary: '#10B981',
              secondary: '#fff',
            },
            style: {
              background: '#ECFDF5',
              color: '#065F46',
              borderLeft: '5px solid #10B981',
            },
          },
          error: {
            iconTheme: {
              primary: '#EF4444',
              secondary: '#fff',
            },
            style: {
              background: '#FEF2F2',
              color: '#991B1B',
              borderLeft: '5px solid #EF4444',
            },
          },
          loading: {
            iconTheme: {
              primary: '#3B82F6',
              secondary: '#fff',
            },
            style: {
              background: '#EFF6FF',
              color: '#1E40AF',
              borderLeft: '5px solid #3B82F6',
            },
          },
        }}
      />

      <div className="relative z-10">

        {/* Main Content with Loading Overlay */}
        {isGenerating && <LoadingProgress />}
        
        <AnimatePresence mode="wait">
          {step === 'template' && (
            <motion.div
              key="template"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
            >
              <TemplateSelectionNew onSelect={handleTemplateSelect} />
            </motion.div>
          )}

          {step === 'form' && selectedTemplate && (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="pt-24 pb-16"
            >
              <PRDFormNew
                templateType={selectedTemplate}
                onSubmit={handleFormSubmit}
                onBack={() => setStep('template')}
                isLoading={isGenerating}
              />
            </motion.div>
          )}

          {step === 'output' && generatedPRD && (
            <motion.div
              key="output"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="pt-24 pb-16"
            >
              <PRDOutputNew
                prd={generatedPRD}
                formData={formData!}
                generationTime={generationTime}
                onStartOver={handleStartOver}
                onRegenerateSection={handleRegenerateSection}
                isRegenerating={isGenerating}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
