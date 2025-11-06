'use client';

import { useState } from 'react';
import { ResumeTemplate } from '@/types';

interface ProfileInputProps {
  onGenerate: (linkedinUrl: string, useAI: boolean) => void;
  loading: boolean;
  selectedTemplate: ResumeTemplate;
  onTemplateChange: (template: ResumeTemplate) => void;
}

const templates: { value: ResumeTemplate; label: string; description: string }[] = [
  {
    value: 'professional',
    label: 'Professional',
    description: 'Classic and clean design',
  },
  {
    value: 'modern',
    label: 'Modern',
    description: 'Contemporary with accent colors',
  },
  {
    value: 'minimal',
    label: 'Minimal',
    description: 'Simple and elegant',
  },
  {
    value: 'creative',
    label: 'Creative',
    description: 'Bold and unique layout',
  },
];

export default function ProfileInput({
  onGenerate,
  loading,
  selectedTemplate,
  onTemplateChange,
}: ProfileInputProps) {
  const [linkedinUrl, setLinkedinUrl] = useState('');
  const [useAI, setUseAI] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (linkedinUrl.trim()) {
      onGenerate(linkedinUrl.trim(), useAI);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-lg border border-gray-200 p-6">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* LinkedIn URL Input */}
        <div>
          <label htmlFor="linkedin-url" className="block text-sm font-medium text-gray-700 mb-2">
            LinkedIn Profile URL
          </label>
          <input
            type="url"
            id="linkedin-url"
            value={linkedinUrl}
            onChange={(e) => setLinkedinUrl(e.target.value)}
            placeholder="https://www.linkedin.com/in/username"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            required
            disabled={loading}
          />
          <p className="mt-2 text-sm text-gray-500">
            Enter the full URL of your LinkedIn profile
          </p>
        </div>

        {/* Template Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Choose Template
          </label>
          <div className="grid grid-cols-2 gap-3">
            {templates.map((template) => (
              <button
                key={template.value}
                type="button"
                onClick={() => onTemplateChange(template.value)}
                disabled={loading}
                className={`p-4 border-2 rounded-lg text-left transition-all ${
                  selectedTemplate === template.value
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                } ${loading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
              >
                <div className="font-medium text-gray-900">{template.label}</div>
                <div className="text-xs text-gray-500 mt-1">{template.description}</div>
              </button>
            ))}
          </div>
        </div>

        {/* AI Enhancement Toggle */}
        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
          <div className="flex-1">
            <label htmlFor="use-ai" className="font-medium text-gray-900 cursor-pointer">
              AI Enhancement
            </label>
            <p className="text-sm text-gray-500 mt-1">
              Use AI to optimize and enhance your resume content
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={useAI}
            onClick={() => setUseAI(!useAI)}
            disabled={loading}
            className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
              useAI ? 'bg-blue-600' : 'bg-gray-200'
            } ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            <span
              className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                useAI ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        {/* Generate Button */}
        <button
          type="submit"
          disabled={loading || !linkedinUrl.trim()}
          className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        >
          {loading ? (
            <span className="flex items-center justify-center">
              <svg
                className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
              Generating...
            </span>
          ) : (
            'Generate Resume'
          )}
        </button>
      </form>
    </div>
  );
}
