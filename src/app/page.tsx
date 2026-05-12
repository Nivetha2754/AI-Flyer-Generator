'use client';

import { useState } from 'react';
import { Sparkles, Loader2, ArrowRight, Edit2, Check } from 'lucide-react';
import FlyerCard from '@/components/FlyerCard';

interface Flyer {
  title: string;
  tagline: string;
  description: string;
  cta: string;
  imageUrl: string;
}

export default function Home() {
  const [prompt, setPrompt] = useState('');
  const [flyers, setFlyers] = useState<Flyer[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const generateFlyers = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setIsLoading(true);
    setError('');
    setFlyers([]);

    try {
      const res = await fetch('/api/generate-flyers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt })
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to generate flyers');
      }

      setFlyers(data.flyers || []);
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white selection:bg-purple-500/30">
      {/* Hero Section */}
      <div className="relative overflow-hidden border-b border-white/10 bg-black">
        {/* Abstract gradient background */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] opacity-30 blur-[100px] bg-gradient-to-r from-violet-600 via-fuchsia-600 to-orange-600 rounded-full pointer-events-none" />
        
        <div className="relative max-w-5xl mx-auto px-6 py-24 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-white/80 mb-8">
            <Sparkles size={16} className="text-fuchsia-400" />
            <span>AI-Powered Flyer Generator</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 bg-gradient-to-br from-white to-white/50 bg-clip-text text-transparent">
            Design beautiful flyers <br className="hidden md:block" />
            in seconds.
          </h1>
          
          <p className="text-lg md:text-xl text-white/60 mb-12 max-w-2xl mx-auto font-light">
            Describe your event, business, or party, and our AI will generate ready-to-use, visually stunning flyers. Edit them instantly.
          </p>

          <form onSubmit={generateFlyers} className="max-w-2xl mx-auto relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-violet-600 to-fuchsia-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-500" />
            <div className="relative flex flex-col md:flex-row gap-2 p-2 bg-black/80 backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl">
              <input
                type="text"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="e.g., A techno music festival in Berlin..."
                className="flex-1 bg-transparent px-6 py-4 text-lg text-white placeholder-white/40 focus:outline-none rounded-xl"
                disabled={isLoading}
              />
              <button
                type="submit"
                disabled={isLoading || !prompt.trim()}
                className="inline-flex items-center justify-center gap-2 bg-white text-black px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="animate-spin" size={24} />
                    Generating...
                  </>
                ) : (
                  <>
                    Generate
                    <ArrowRight size={20} />
                  </>
                )}
              </button>
            </div>
          </form>
          {error && (
            <p className="text-red-400 mt-4 text-sm font-medium animate-in fade-in">{error}</p>
          )}
        </div>
      </div>

      {/* Results Section */}
      {flyers.length > 0 && (
        <div className="max-w-7xl mx-auto px-6 py-24">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-3xl font-bold tracking-tight">Your Generated Flyers</h2>
            <p className="text-white/50 text-sm">Click the edit icon to modify text</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {flyers.map((flyer, idx) => (
              <FlyerCard key={idx} flyer={flyer} />
            ))}
          </div>
        </div>
      )}
      
      {/* Empty State / Features when no flyers */}
      {!isLoading && flyers.length === 0 && (
        <div className="max-w-5xl mx-auto px-6 py-24 text-center">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-white/60">
            <div>
              <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Sparkles className="text-white" />
              </div>
              <h3 className="text-white font-semibold text-lg mb-2">Smart Generation</h3>
              <p>Advanced AI crafts the perfect copy and selects matching imagery for your prompt.</p>
            </div>
            <div>
              <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Edit2 className="text-white" />
              </div>
              <h3 className="text-white font-semibold text-lg mb-2">Inline Editing</h3>
              <p>Click any flyer to instantly edit titles, descriptions, and calls-to-action.</p>
            </div>
            <div>
              <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Check className="text-white" />
              </div>
              <h3 className="text-white font-semibold text-lg mb-2">Production Ready</h3>
              <p>High-quality Unsplash images and modern typography make your flyers stand out.</p>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
