import React from 'react';
import { ShieldCheck, Heart, Info, RefreshCw } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const Footer: React.FC = () => {
  const { language, loadDemoData, resetData } = useApp();

  return (
    <footer className="mt-16 bg-slate-900 dark:bg-slate-950 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        {/* Medical Safety Disclaimer Banner */}
        <div className="bg-amber-950/60 border-2 border-amber-500/40 rounded-2xl p-5 mb-8 text-amber-100 flex flex-col md:flex-row items-start md:items-center gap-4">
          <div className="p-3 bg-amber-500/20 text-amber-300 rounded-xl shrink-0">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <div className="text-sm space-y-1">
            <h4 className="font-bold text-base text-amber-300">
              {language === 'as' ? 'চিকিৎসাজনিত সতৰ্কবাৰ্তা (Safety Notice)' : language === 'hi' ? 'चिकित्सा सुरक्षा सूचना' : 'Medical Safety & Purpose Notice'}
            </h4>
            <p className="text-amber-200/90 leading-relaxed">
              {language === 'as'
                ? 'MindCare হৈছে এক প্ৰযুক্তিগত নমুনা যি স্মৃতি আৰু মগজুৰ সক্ৰিয়তা বজাই ৰখাত সহায় কৰে। ই কোনো ৰোগ নিৰ্ণয় নকৰে বা ডাক্তৰী বিধান নিদিয়ে।'
                : language === 'hi'
                ? 'MindCare एक संज्ञानात्मक अभ्यास और स्मृति सहायक प्रोटोटाइप है। यह किसी भी प्रकार का चिकित्सीय निदान या दवा की सलाह नहीं देता है।'
                : 'MindCare is a Smart India Hackathon (SIH26003) cognitive engagement and memory assistance prototype. It does NOT provide clinical diagnosis, medical treatment, or prescription advice.'}
            </p>
          </div>
        </div>

        {/* Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-8 border-b border-slate-800 text-sm">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-2xl">🧠</span>
              <span className="text-xl font-bold text-white">MindCare NER</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              AI-Based Cognitive Gaming & Regional Memory Assistance Platform tailored for Elderly Dementia Patients in Assam and the North Eastern Region.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-3">Supported Regional Languages</h4>
            <ul className="space-y-1.5 text-slate-400 text-sm">
              <li>• English (Indian English voice assistance)</li>
              <li>• অসমীয়া / Assamese (Regional cultural memories & prompts)</li>
              <li>• हिंदी / Hindi (Complete voice & text companion)</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-3">Prototype Controls</h4>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => {
                  if (confirm('Load realistic 14-day demonstration patient history for SIH evaluation?')) {
                    loadDemoData();
                  }
                }}
                className="px-3 py-1.5 bg-teal-800 hover:bg-teal-700 text-white rounded-lg text-xs font-medium flex items-center gap-1.5 transition-colors"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Load Demo Patient
              </button>
              <button
                onClick={() => {
                  if (confirm('Reset patient records to a clean fresh slate (clear game history)?')) {
                    resetData();
                  }
                }}
                className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs font-medium transition-colors"
              >
                Reset / Clean Slate
              </button>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} MindCare — SIH26003 Smart India Hackathon Prototype.</p>
          <div className="flex items-center gap-1 text-slate-400">
            <span>Built with care for our elders</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
            <span>in North Eastern Region</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
