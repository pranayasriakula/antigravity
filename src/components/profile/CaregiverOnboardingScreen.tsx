import React, { useState } from 'react';
import { UserCheck, Phone, Mail, ArrowLeft, Check, Sparkles, Heart, AlertCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { CaregiverProfile } from '../../types';

interface CaregiverOnboardingScreenProps {
  onCompleted?: () => void;
  onBack?: () => void;
  initialData?: CaregiverProfile | null;
  isEditing?: boolean;
}

export const CaregiverOnboardingScreen: React.FC<CaregiverOnboardingScreenProps> = ({
  onCompleted,
  onBack,
  initialData,
  isEditing = false
}) => {
  const { updateCaregiverProfile, profile, hasPatientProfile, language } = useApp();

  const [name, setName] = useState(initialData?.name || '');
  const [relationship, setRelationship] = useState(initialData?.relationship || 'Daughter (Primary Caregiver)');
  const [phone, setPhone] = useState(initialData?.phone || '');
  const [email, setEmail] = useState(initialData?.email || '');
  const [notes, setNotes] = useState(initialData?.notes || '');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const trimmedName = name.trim();
    if (!trimmedName) {
      setErrorMsg(language === 'as' ? 'অনুগ্ৰহ কৰি যত্নকাৰীৰ নাম লিখক।' : language === 'hi' ? 'कृपया देखभालकर्ता का नाम दर्ज करें।' : 'Please enter caregiver name.');
      return;
    }

    const trimmedPhone = phone.trim();
    if (!trimmedPhone) {
      setErrorMsg(language === 'as' ? 'অনুগ্ৰহ কৰি ফোন নম্বৰ লিখক।' : language === 'hi' ? 'कृपया फोन नंबर दर्ज करें।' : 'Please enter contact phone number.');
      return;
    }

    const newCaregiver: CaregiverProfile = {
      id: initialData?.id || `caregiver-${Date.now()}`,
      name: trimmedName,
      relationship: relationship.trim() || 'Caregiver',
      phone: trimmedPhone,
      email: email.trim() || 'caregiver@mindcare.in',
      notes: notes.trim() || 'Monitoring patient cognitive progress and routine adherence.',
      createdAt: initialData?.createdAt || new Date().toISOString()
    };

    updateCaregiverProfile(newCaregiver);

    if (onCompleted) {
      onCompleted();
    }
  };

  return (
    <div className="max-w-3xl mx-auto py-6 px-4 space-y-6 animate-fadeIn">
      {/* Top bar */}
      <div className="flex items-center justify-between">
        {onBack && (
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white bg-slate-100 dark:bg-slate-800 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{language === 'as' ? 'উভতি যাওক' : language === 'hi' ? 'पीछे जाएँ' : 'Back to Roles'}</span>
          </button>
        )}
        <div className="text-right">
          <span className="text-xs uppercase font-extrabold bg-indigo-100 dark:bg-indigo-950/80 text-indigo-800 dark:text-indigo-300 px-3 py-1 rounded-full border border-indigo-200 dark:border-indigo-800">
            {isEditing ? 'Edit Caregiver' : 'Step 2: Caregiver Setup'}
          </span>
        </div>
      </div>

      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-indigo-950 text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-800 space-y-2">
        <div className="flex items-center gap-2">
          <span className="text-3xl">👩‍⚕️</span>
          <h1 className="text-2xl sm:text-3xl font-extrabold">
            {isEditing 
              ? (language === 'as' ? 'যত্নকাৰী প্ৰফাইল সম্পাদনা' : language === 'hi' ? 'केयरगिवर प्रोफ़ाइल संपादित करें' : 'Edit Caregiver Profile')
              : (language === 'as' ? 'যত্নকাৰী পঞ্জীয়ন' : language === 'hi' ? 'केयरगिवर प्रोफ़ाइल सेटअप' : 'Caregiver Profile Setup')}
          </h1>
        </div>
        <p className="text-slate-300 text-xs sm:text-sm max-w-xl">
          {language === 'as'
            ? 'যত্নকাৰী হিচাপে আপোনাৰ তথ্য দিয়ক যাতে আপুনি ৰোগীৰ স্বাস্থ্য আৰু স্মৃতি নিয়ন্ত্ৰণ কৰিব পাৰে।'
            : language === 'hi'
            ? 'अपनी जानकारी दर्ज करें ताकि आप मरीज़ की स्वास्थ्य प्रगति एवं दिनचर्या की निगरानी कर सकें।'
            : 'Set up your caregiver profile to monitor patient cognitive progress, routine compliance, and emergency contacts.'}
        </p>
      </div>

      {/* Patient Connection Status Card */}
      {hasPatientProfile && profile ? (
        <div className="bg-teal-50 dark:bg-teal-950/40 border-2 border-teal-200 dark:border-teal-800/60 rounded-2xl p-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img
              src={profile.avatarUrl || 'https://images.unsplash.com/photo-1581579438747-1dc8d17bbce4?w=300&auto=format&fit=crop&q=80'}
              alt={profile.name}
              className="w-12 h-12 rounded-xl object-cover border border-teal-300 shrink-0"
            />
            <div>
              <span className="text-[11px] uppercase font-bold text-teal-700 dark:text-teal-400">Assigned Patient</span>
              <h4 className="font-bold text-slate-800 dark:text-white text-sm">
                {profile.name} (Age {profile.age}) • {profile.bloodType || 'B+'}
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400">{profile.location}</p>
            </div>
          </div>
          <span className="text-xs font-bold bg-teal-600 text-white px-2.5 py-1 rounded-full shrink-0">
            Connected
          </span>
        </div>
      ) : (
        <div className="bg-amber-50 dark:bg-amber-950/40 border-2 border-amber-200 dark:border-amber-800/60 rounded-2xl p-4 flex items-center justify-between gap-4 text-xs text-amber-900 dark:text-amber-200">
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-amber-600 shrink-0" />
            <span>No patient profile created yet. You can set up your caregiver profile first and add or manage the patient profile directly from the Caregiver Dashboard.</span>
          </div>
        </div>
      )}

      {/* Form Card */}
      <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border-2 border-slate-200 dark:border-slate-800 shadow-card space-y-6">
        {errorMsg && (
          <div className="p-4 bg-rose-50 dark:bg-rose-950/60 border border-rose-300 dark:border-rose-800 text-rose-800 dark:text-rose-200 text-xs sm:text-sm font-semibold rounded-2xl flex items-center gap-2">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <div className="space-y-4">
          <h2 className="text-base sm:text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-2">
            <UserCheck className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <span>Caregiver Details</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs uppercase font-bold text-slate-600 dark:text-slate-400 mb-1">
                Caregiver Full Name *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Priya Baruah"
                className="w-full px-4 py-3 rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-white text-sm font-medium focus:border-indigo-500 focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs uppercase font-bold text-slate-600 dark:text-slate-400 mb-1">
                Relationship to Patient *
              </label>
              <input
                type="text"
                required
                value={relationship}
                onChange={(e) => setRelationship(e.target.value)}
                placeholder="e.g. Daughter, Son, Spouse, Care Nurse"
                className="w-full px-4 py-3 rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-white text-sm font-medium focus:border-indigo-500 focus:outline-none transition-colors"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs uppercase font-bold text-slate-600 dark:text-slate-400 mb-1 flex items-center gap-1">
                <Phone className="w-3.5 h-3.5 text-indigo-600" />
                <span>Contact Phone Number *</span>
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98640 12345"
                className="w-full px-4 py-3 rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-white text-sm font-medium focus:border-indigo-500 focus:outline-none transition-colors font-mono"
              />
            </div>

            <div>
              <label className="block text-xs uppercase font-bold text-slate-600 dark:text-slate-400 mb-1 flex items-center gap-1">
                <Mail className="w-3.5 h-3.5 text-indigo-600" />
                <span>Email Address</span>
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="priya.baruah@mindcare.in"
                className="w-full px-4 py-3 rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-white text-sm font-medium focus:border-indigo-500 focus:outline-none transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs uppercase font-bold text-slate-600 dark:text-slate-400 mb-1">
              Caregiver Monitoring Notes
            </label>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Focus on morning routine compliance and 15-minute daily memory match exercises."
              className="w-full px-4 py-3 rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-white text-sm font-medium focus:border-indigo-500 focus:outline-none transition-colors"
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-end gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              className="w-full sm:w-auto px-6 py-3 rounded-2xl text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 font-bold text-sm transition-colors"
            >
              Cancel
            </button>
          )}

          <button
            type="submit"
            className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-indigo-600 to-slate-900 hover:from-indigo-700 hover:to-slate-950 text-white font-extrabold text-sm sm:text-base rounded-2xl shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-2 active:scale-98 transition-all"
          >
            <Check className="w-5 h-5" />
            <span>{isEditing ? 'Save Caregiver Changes' : 'Complete Setup & Open Workstation'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};
