import React, { useState } from 'react';
import { Cpu, Loader2, Sparkles, Terminal } from 'lucide-react';
import { generateLyricsConcept } from '../services/geminiService';
import { GenerationState } from '../types';

const LyricsGenerator: React.FC = () => {
  const [mood, setMood] = useState('');
  const [theme, setTheme] = useState('');
  const [result, setResult] = useState('');
  const [status, setStatus] = useState<GenerationState>(GenerationState.IDLE);

  const handleGenerate = async () => {
    if (!mood || !theme) return;
    
    setStatus(GenerationState.LOADING);
    setResult('');
    
    try {
      const text = await generateLyricsConcept(mood, theme);
      setResult(text);
      setStatus(GenerationState.SUCCESS);
    } catch (error) {
      setResult('Error: Neural Link Failed.');
      setStatus(GenerationState.ERROR);
    }
  };

  return (
    <section id="ai-lab" className="py-24 bg-neon-surface relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-neon-purple via-neon-pink to-neon-cyan"></div>
      <div className="absolute -left-20 top-20 w-64 h-64 bg-neon-purple/20 rounded-full blur-3xl"></div>
      <div className="absolute -right-20 bottom-20 w-64 h-64 bg-neon-cyan/20 rounded-full blur-3xl"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 text-neon-cyan mb-4 border border-neon-cyan/30 px-3 py-1 rounded-full bg-black/30 backdrop-blur">
            <Cpu size={16} />
            <span className="text-xs font-mono uppercase tracking-widest">Powered by Google Gemini</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">NEURAL LYRIC LAB</h2>
          <p className="text-gray-400 max-w-lg mx-auto">
            Collaborate with the machine. Input your vibe, and let the AI generate a song concept in the style of Neon Horizon.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Controls */}
          <div className="space-y-6 bg-black/40 p-6 rounded-xl border border-white/10 backdrop-blur-sm">
            <div>
              <label className="block text-xs font-mono text-neon-pink mb-2 uppercase tracking-wider">Mood / Vibe</label>
              <input
                type="text"
                value={mood}
                onChange={(e) => setMood(e.target.value)}
                placeholder="e.g. Melancholic rain, High speed chase..."
                className="w-full bg-neon-dark border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-neon-pink focus:ring-1 focus:ring-neon-pink transition-all"
              />
            </div>
            
            <div>
              <label className="block text-xs font-mono text-neon-cyan mb-2 uppercase tracking-wider">Key Theme</label>
              <input
                type="text"
                value={theme}
                onChange={(e) => setTheme(e.target.value)}
                placeholder="e.g. Lost love, Robots, Tokyo at night..."
                className="w-full bg-neon-dark border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan transition-all"
              />
            </div>

            <button
              onClick={handleGenerate}
              disabled={status === GenerationState.LOADING || !mood || !theme}
              className={`w-full py-4 rounded-lg font-bold uppercase tracking-widest flex items-center justify-center gap-2 transition-all ${
                status === GenerationState.LOADING
                  ? 'bg-gray-800 text-gray-500 cursor-not-allowed'
                  : 'bg-gradient-to-r from-neon-purple to-neon-pink hover:from-neon-pink hover:to-neon-purple text-white shadow-lg shadow-neon-purple/25 hover:shadow-neon-pink/40'
              }`}
            >
              {status === GenerationState.LOADING ? (
                <>
                  <Loader2 className="animate-spin" /> Processing Data...
                </>
              ) : (
                <>
                  <Sparkles size={18} /> Generate Concept
                </>
              )}
            </button>
          </div>

          {/* Output Console */}
          <div className="relative bg-black rounded-xl border border-gray-800 p-6 font-mono text-sm overflow-hidden min-h-[300px] shadow-inner">
            <div className="flex items-center gap-2 border-b border-gray-800 pb-2 mb-4">
              <Terminal size={14} className="text-gray-500" />
              <span className="text-gray-500 text-xs">OUTPUT_CONSOLE_V3.0</span>
            </div>

            {status === GenerationState.IDLE && (
              <div className="h-full flex flex-col items-center justify-center text-gray-700 opacity-50">
                <Cpu size={48} className="mb-4" />
                <p>Waiting for input stream...</p>
              </div>
            )}
            
            {status === GenerationState.LOADING && (
              <div className="space-y-2 animate-pulse">
                <div className="h-4 bg-gray-800 rounded w-3/4"></div>
                <div className="h-4 bg-gray-800 rounded w-1/2"></div>
                <div className="h-4 bg-gray-800 rounded w-5/6"></div>
              </div>
            )}

            {status === GenerationState.SUCCESS && (
              <div className="prose prose-invert prose-sm max-w-none animate-in fade-in duration-500">
                <pre className="whitespace-pre-wrap font-mono text-neon-cyan leading-relaxed">
                  {result}
                </pre>
              </div>
            )}

            {status === GenerationState.ERROR && (
               <div className="text-red-500 font-bold animate-pulse">
                 {result}
               </div>
            )}
            
            {/* Scanline effect */}
            <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%] z-20"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LyricsGenerator;