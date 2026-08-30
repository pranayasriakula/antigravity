import React, { useState } from 'react';
import { X, Heart, Image, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { MemoryCategory } from '../../types';

interface AddMemoryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AddMemoryModal: React.FC<AddMemoryModalProps> = ({ isOpen, onClose }) => {
  const { addMemory, language } = useApp();

  const [name, setName] = useState('');
  const [relationship, setRelationship] = useState('');
  const [memoryText, setMemoryText] = useState('');
  const [category, setCategory] = useState<MemoryCategory>('person');
  const [imageUrl, setImageUrl] = useState('');
  const [dateInfo, setDateInfo] = useState('');
  const [regionalContext, setRegionalContext] = useState('Guwahati, Assam');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !memoryText.trim()) return;

    addMemory({
      name: name.trim(),
      relationship: relationship.trim() || undefined,
      memoryText: memoryText.trim(),
      category,
      imageUrl: imageUrl.trim() || 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=300&auto=format&fit=crop&q=80',
      dateInfo: dateInfo.trim() || undefined,
      regionalContext: regionalContext.trim() || undefined,
    });

    setName('');
    setRelationship('');
    setMemoryText('');
    setImageUrl('');
    setDateInfo('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border-4 border-amber-500/20 text-slate-800 dark:text-slate-100 relative max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          aria-label="Close"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 rounded-2xl">
            <Heart className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-800 dark:text-white">
              {language === 'as' ? 'নতুন স্মৃতি সংৰক্ষণ কৰক' : language === 'hi' ? 'नई स्मृति जोड़ें' : 'Save Cherished Memory'}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Add family photo, hometown location or joyful memory
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs uppercase font-bold text-slate-500 dark:text-slate-400 mb-1">
                Name / Title *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Ananya or Guwahati Home"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-white text-sm font-medium focus:border-teal-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs uppercase font-bold text-slate-500 dark:text-slate-400 mb-1">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as MemoryCategory)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-white text-sm font-medium focus:border-teal-500 focus:outline-none"
              >
                <option value="person">Family / Person</option>
                <option value="place">Place / Home</option>
                <option value="activity">Favorite Activity</option>
                <option value="milestone">Life Milestone</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs uppercase font-bold text-slate-500 dark:text-slate-400 mb-1">
                Relationship / Subtitle
              </label>
              <input
                type="text"
                value={relationship}
                onChange={(e) => setRelationship(e.target.value)}
                placeholder="e.g. Granddaughter, Family Home"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-white text-sm font-medium focus:border-teal-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs uppercase font-bold text-slate-500 dark:text-slate-400 mb-1">
                Regional Context / Location
              </label>
              <input
                type="text"
                value={regionalContext}
                onChange={(e) => setRegionalContext(e.target.value)}
                placeholder="e.g. Silpukhuri, Guwahati"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-white text-sm font-medium focus:border-teal-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs uppercase font-bold text-slate-500 dark:text-slate-400 mb-1">
              Comforting Memory Description *
            </label>
            <textarea
              rows={3}
              required
              value={memoryText}
              onChange={(e) => setMemoryText(e.target.value)}
              placeholder="e.g. Ananya loves drawing colorful flowers and greeting you with a cheerful hug every evening."
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-white text-sm font-medium focus:border-teal-500 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs uppercase font-bold text-slate-500 dark:text-slate-400 mb-1">
                Photo Image URL (Optional)
              </label>
              <input
                type="url"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="https://..."
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-white text-sm font-medium focus:border-teal-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs uppercase font-bold text-slate-500 dark:text-slate-400 mb-1">
                Date / Note Tag
              </label>
              <input
                type="text"
                value={dateInfo}
                onChange={(e) => setDateInfo(e.target.value)}
                placeholder="e.g. Visits Every Sunday"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-white text-sm font-medium focus:border-teal-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-4 border-t border-slate-100 dark:border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs rounded-xl shadow transition-colors"
            >
              Save Memory
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
