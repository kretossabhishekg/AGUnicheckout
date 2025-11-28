import React, { useState, useEffect } from 'react';
import { Sparkles, AlertTriangle, CheckCircle, Shield, ArrowRight } from 'lucide-react';
import { SessionConfig, AISuggestion } from '../types';
import { analyzeCheckoutSession } from '../services/geminiService';

interface AIAssistantProps {
  config: SessionConfig;
  onApplyFix: (fix: Partial<SessionConfig>) => void;
}

const AIAssistant: React.FC<AIAssistantProps> = ({ config, onApplyFix }) => {
  const [suggestions, setSuggestions] = useState<AISuggestion[]>([]);
  const [loading, setLoading] = useState(false);
  const [analyzed, setAnalyzed] = useState(false);

  const handleAnalyze = async () => {
    setLoading(true);
    const results = await analyzeCheckoutSession(config);
    setSuggestions(results);
    setLoading(false);
    setAnalyzed(true);
  };

  // Re-analyze when significant config changes, but debounce it or make it manual to avoid spamming API in prototype
  // For this prototype, we'll keep it manual or triggered by a button to show the interaction clearly.

  return (
    <div className="flex flex-col h-full bg-white border-l border-gray-200 w-80">
      <div className="p-4 border-b border-gray-100 bg-gradient-to-r from-indigo-50 to-white">
        <div className="flex items-center gap-2 text-indigo-700">
          <Sparkles className="w-5 h-5" />
          <h2 className="font-semibold">AI Assistant</h2>
        </div>
        <p className="text-xs text-gray-500 mt-1">
            Optimize your checkout flow with Gemini.
        </p>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {!analyzed && !loading && (
             <div className="text-center py-10">
                <div className="w-16 h-16 bg-indigo-50 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Sparkles className="w-8 h-8 text-indigo-500" />
                </div>
                <h3 className="text-sm font-medium text-gray-900">Ready to optimize?</h3>
                <p className="text-xs text-gray-500 mt-2 px-4 mb-6">
                    Let AI analyze your gateway settings, fields, and UX for better conversion.
                </p>
                <button 
                    onClick={handleAnalyze}
                    className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors shadow-sm"
                >
                    Analyze Session
                </button>
             </div>
        )}

        {loading && (
             <div className="space-y-4 animate-pulse">
                {[1, 2, 3].map(i => (
                    <div key={i} className="h-24 bg-gray-100 rounded-lg"></div>
                ))}
             </div>
        )}

        {suggestions.map((suggestion) => (
          <div 
            key={suggestion.id} 
            className={`p-4 rounded-lg border text-sm ${
                suggestion.type === 'warning' ? 'bg-amber-50 border-amber-200' :
                suggestion.type === 'security' ? 'bg-red-50 border-red-200' :
                'bg-blue-50 border-blue-200'
            }`}
          >
            <div className="flex items-start gap-3">
                <div className="mt-0.5">
                    {suggestion.type === 'warning' && <AlertTriangle className="w-4 h-4 text-amber-600" />}
                    {suggestion.type === 'security' && <Shield className="w-4 h-4 text-red-600" />}
                    {(suggestion.type === 'optimization' || suggestion.type === 'ux') && <CheckCircle className="w-4 h-4 text-blue-600" />}
                </div>
                <div className="flex-1">
                    <p className={`font-medium mb-1 ${
                        suggestion.type === 'warning' ? 'text-amber-900' :
                        suggestion.type === 'security' ? 'text-red-900' :
                        'text-blue-900'
                    }`}>
                        {suggestion.type.charAt(0).toUpperCase() + suggestion.type.slice(1)}
                    </p>
                    <p className="text-gray-700 leading-relaxed">
                        {suggestion.message}
                    </p>
                    {suggestion.actionLabel && (
                        <button 
                            className="mt-3 text-xs font-semibold uppercase tracking-wide flex items-center gap-1 hover:underline"
                            style={{ color: 'inherit' }}
                        >
                            {suggestion.actionLabel} <ArrowRight className="w-3 h-3" />
                        </button>
                    )}
                </div>
            </div>
          </div>
        ))}
        
        {analyzed && suggestions.length > 0 && (
            <button 
                onClick={handleAnalyze}
                className="w-full mt-4 py-2 text-xs text-gray-500 hover:text-gray-700 underline"
            >
                Re-analyze
            </button>
        )}
      </div>
    </div>
  );
};

export default AIAssistant;
