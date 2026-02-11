
import React, { useState, useRef, useCallback } from 'react';
import { Layout } from './components/Layout';
import { AnalysisResults } from './components/AnalysisResults';
import { AppState, Gender, StyleAnalysis } from './types';
import { analyzeStyle } from './services/geminiService';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    image: null,
    gender: 'Female',
    isAnalyzing: false,
    result: null,
    error: null,
  });

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setState(prev => ({ ...prev, image: reader.result as string, error: null }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async () => {
    if (!state.image) return;

    setState(prev => ({ ...prev, isAnalyzing: true, error: null }));
    try {
      const analysis = await analyzeStyle(state.image, state.gender);
      setState(prev => ({ ...prev, result: analysis, isAnalyzing: false }));
    } catch (err: any) {
      console.error(err);
      setState(prev => ({ ...prev, isAnalyzing: false, error: err.message || "Styling analysis failed. Please try a clearer photo." }));
    }
  };

  const handleReset = () => {
    setState({
      image: null,
      gender: 'Female',
      isAnalyzing: false,
      result: null,
      error: null,
    });
  };

  return (
    <Layout>
      {!state.result ? (
        <div className="max-w-4xl mx-auto px-4 py-12 md:py-20 text-center">
          <div className="mb-12 animate-in fade-in slide-in-from-top-4 duration-1000">
            <h2 className="text-5xl md:text-7xl font-serif font-bold text-slate-900 mb-6 tracking-tight">
              AI Powered <br />
              <span className="text-indigo-600 italic">Personal Styling</span>
            </h2>
            <p className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed">
              Upload a photo to discover your perfect color palette and get tailored fashion recommendations based on your unique skin tone.
            </p>
          </div>

          <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-2xl shadow-indigo-100/50 border border-slate-100 animate-in fade-in zoom-in-95 duration-700">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              {/* Left Side: Upload */}
              <div className="flex flex-col items-center">
                <div 
                  onClick={() => fileInputRef.current?.click()}
                  className={`w-full aspect-[4/5] rounded-3xl border-2 border-dashed flex flex-col items-center justify-center cursor-pointer transition-all overflow-hidden relative group ${
                    state.image ? 'border-indigo-200' : 'border-slate-300 hover:border-indigo-400 bg-slate-50'
                  }`}
                >
                  {state.image ? (
                    <>
                      <img src={state.image} alt="Profile" className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <span className="text-white font-medium bg-white/20 backdrop-blur px-4 py-2 rounded-full border border-white/30">Change Photo</span>
                      </div>
                    </>
                  ) : (
                    <div className="text-center p-6">
                      <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-sm mx-auto mb-4 text-3xl">📸</div>
                      <p className="font-bold text-slate-900 mb-1">Upload Photo</p>
                      <p className="text-sm text-slate-500">Selfie or clear portrait works best</p>
                    </div>
                  )}
                  <input 
                    type="file" 
                    accept="image/*" 
                    ref={fileInputRef} 
                    onChange={handleFileChange} 
                    className="hidden" 
                  />
                </div>
              </div>

              {/* Right Side: Options */}
              <div className="text-left">
                <div className="mb-8">
                  <label className="block text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Select Gender</label>
                  <div className="grid grid-cols-2 gap-3">
                    {(['Male', 'Female'] as Gender[]).map((g) => (
                      <button
                        key={g}
                        onClick={() => setState(prev => ({ ...prev, gender: g }))}
                        className={`py-4 px-6 rounded-2xl font-bold transition-all border ${
                          state.gender === g 
                            ? 'bg-indigo-600 text-white border-indigo-600 shadow-lg shadow-indigo-200' 
                            : 'bg-white text-slate-600 border-slate-200 hover:border-indigo-200'
                        }`}
                      >
                        {g === 'Male' ? '👨 Male' : '👩 Female'}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-4 pt-4">
                  <button
                    disabled={!state.image || state.isAnalyzing}
                    onClick={handleAnalyze}
                    className="w-full py-5 bg-slate-900 text-white rounded-2xl font-bold text-lg hover:bg-indigo-700 transition-all shadow-xl shadow-slate-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 group"
                  >
                    {state.isAnalyzing ? (
                      <>
                        <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                        Analyzing...
                      </>
                    ) : (
                      <>
                        Generate Styling
                        <span className="group-hover:translate-x-1 transition-transform">✨</span>
                      </>
                    )}
                  </button>
                  <p className="text-[10px] text-center text-slate-400 leading-relaxed">
                    By uploading, you agree to our Terms of Service. <br />
                    Photo is processed locally and via secure AI analysis.
                  </p>
                </div>

                {state.error && (
                  <div className="mt-6 p-4 bg-rose-50 border border-rose-100 rounded-xl text-rose-600 text-sm flex items-start gap-3">
                    <span className="text-lg">⚠️</span>
                    {state.error}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            <div className="p-6">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-sm mb-4">🎨</div>
              <h4 className="font-bold text-slate-900 mb-2">Color Matching</h4>
              <p className="text-sm text-slate-500">Advanced analysis of skin undertones to find colors that make you glow.</p>
            </div>
            <div className="p-6">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-sm mb-4">👔</div>
              <h4 className="font-bold text-slate-900 mb-2">Full Outfits</h4>
              <p className="text-sm text-slate-500">Complete styling from head to toe for every occasion in your calendar.</p>
            </div>
            <div className="p-6">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-sm mb-4">🛍️</div>
              <h4 className="font-bold text-slate-900 mb-2">Shop Ready</h4>
              <p className="text-sm text-slate-500">Direct links to verified retailers like Myntra and Zara to get the look instantly.</p>
            </div>
          </div>
        </div>
      ) : (
        <div className="py-12 md:py-20">
          <AnalysisResults data={state.result} onReset={handleReset} />
        </div>
      )}
    </Layout>
  );
};

export default App;
