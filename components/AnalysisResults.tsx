
import React from 'react';
import { StyleAnalysis, Recommendation, ColorInfo } from '../types';

interface AnalysisResultsProps {
  data: StyleAnalysis;
  onReset: () => void;
}

const RecommendationCard: React.FC<{ title: string; rec: Recommendation }> = ({ title, rec }) => (
  <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex flex-col h-full hover:shadow-md transition-shadow">
    <div className="flex items-center gap-3 mb-4">
      <div className="p-2 bg-indigo-50 rounded-lg text-xl">
        {title === 'Casual' && '👕'}
        {title === 'Business' && '💼'}
        {title === 'Formal' && '👔'}
        {title === 'Party' && '✨'}
      </div>
      <h4 className="font-bold text-slate-900">{title}</h4>
    </div>
    <div className="space-y-4 flex-grow">
      <div>
        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Outfit</span>
        <p className="text-slate-700 font-medium leading-tight text-sm">{rec.outfit}</p>
      </div>
      <div>
        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Footwear</span>
        <p className="text-slate-700 font-medium text-sm">{rec.shoes}</p>
      </div>
      <div className="pt-3 border-t border-slate-50 mt-auto">
        <p className="text-[11px] text-slate-500 italic leading-snug">"{rec.reasoning}"</p>
      </div>
    </div>
  </div>
);

const ColorSwatch: React.FC<{ color: ColorInfo }> = ({ color }) => (
  <div className="flex flex-col items-center gap-2 group w-16">
    <div 
      className="w-12 h-12 rounded-full border border-slate-200 shadow-sm transition-transform group-hover:scale-110" 
      style={{ backgroundColor: color.hex }} 
      title={`${color.name} (${color.hex})`}
    />
    <span className="text-[9px] font-semibold text-slate-600 bg-slate-100 px-1.5 py-0.5 rounded text-center leading-tight">
      {color.name}
    </span>
  </div>
);

export const AnalysisResults: React.FC<AnalysisResultsProps> = ({ data, onReset }) => {
  return (
    <div className="max-w-6xl mx-auto px-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-12">
        <div>
          <h2 className="text-4xl font-serif font-bold text-slate-900 mb-2">Style Profile</h2>
          <p className="text-slate-500">Curated specifically for your <span className="text-indigo-600 font-semibold">{data.skinTone}</span> skin tone.</p>
        </div>
        <button 
          onClick={onReset}
          className="px-6 py-2 bg-white text-slate-600 font-semibold rounded-full border border-slate-200 hover:border-indigo-600 hover:text-indigo-600 transition-all shadow-sm active:scale-95"
        >
          New Analysis
        </button>
      </div>

      {/* Skin Tone & Palette */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
        <div className="lg:col-span-4 bg-indigo-900 text-white rounded-[2rem] p-8 flex flex-col justify-center relative overflow-hidden shadow-xl shadow-indigo-900/20">
          <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
            <svg className="w-32 h-32" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/></svg>
          </div>
          <span className="text-indigo-300 font-bold uppercase tracking-widest text-[10px] mb-2">Detected Tone</span>
          <h3 className="text-5xl font-serif font-bold mb-4">{data.skinTone}</h3>
          <p className="text-indigo-100/80 leading-relaxed text-sm">{data.toneDescription}</p>
        </div>

        <div className="lg:col-span-8 bg-white rounded-[2rem] p-8 shadow-xl shadow-slate-200/50 border border-slate-100">
          <h3 className="text-xl font-bold mb-8 text-slate-900">Your Complementary Palette</h3>
          <div className="space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4 block">Primary</span>
                <div className="flex gap-3">
                  {data.palette.primary.map((color, idx) => (
                    <ColorSwatch key={idx} color={color} />
                  ))}
                </div>
              </div>
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4 block">Secondary</span>
                <div className="flex gap-3">
                  {data.palette.secondary.map((color, idx) => (
                    <ColorSwatch key={idx} color={color} />
                  ))}
                </div>
              </div>
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4 block">Accents</span>
                <div className="flex gap-3">
                  {data.palette.accents.map((color, idx) => (
                    <ColorSwatch key={idx} color={color} />
                  ))}
                </div>
              </div>
            </div>
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <p className="text-slate-600 text-sm leading-relaxed">
                <span className="font-bold text-indigo-600 uppercase text-[10px] tracking-widest mr-2">Stylist Note:</span> 
                {data.palette.description}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Outfits */}
      <section className="mb-20">
        <h3 className="text-2xl font-serif font-bold text-slate-900 mb-8 flex items-center gap-3">
          <span className="w-12 h-[2px] bg-indigo-600"></span>
          Curated Outfit Recommendations
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {Object.entries(data.recommendations).map(([key, rec]) => (
            <RecommendationCard key={key} title={key} rec={rec} />
          ))}
        </div>
      </section>

      {/* Details (Hair & Accessories) */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
        <div className="bg-white rounded-[2rem] p-8 border border-slate-100 shadow-sm">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
            <span className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-sm">💇‍♂️</span> 
            Hairstyle Guide
          </h3>
          <ul className="space-y-4">
            {data.hairstyles.map((hair, i) => (
              <li key={i} className="flex items-start gap-3 text-slate-600 text-sm">
                <div className="w-5 h-5 rounded-full bg-indigo-50 flex items-center justify-center flex-shrink-0 text-[10px] font-bold text-indigo-600">
                  {i + 1}
                </div>
                {hair}
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-white rounded-[2rem] p-8 border border-slate-100 shadow-sm">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
            <span className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-sm">⌚</span> 
            Accessory Curation
          </h3>
          <ul className="space-y-4">
            {data.accessories.map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-slate-600 text-sm">
                <div className="w-5 h-5 rounded-full bg-indigo-50 flex items-center justify-center flex-shrink-0 text-[10px] font-bold text-indigo-600">
                  {i + 1}
                </div>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Shopping */}
      <section>
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-2xl font-serif font-bold text-slate-900">Shop the Selection</h3>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Global & Indian Retailers</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {data.shoppingLinks.map((link, idx) => (
            <a 
              key={idx}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-5 bg-slate-900 rounded-2xl hover:bg-indigo-700 transition-all group shadow-lg shadow-slate-900/10"
            >
              <div>
                <span className="text-[9px] font-bold text-indigo-300 uppercase tracking-widest mb-1 block opacity-70 group-hover:opacity-100 transition-opacity">
                  {link.platform}
                </span>
                <h4 className="text-white font-medium text-sm transition-colors">{link.query}</h4>
              </div>
              <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white group-hover:bg-white group-hover:text-slate-900 transition-all flex-shrink-0">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
              </div>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
};
