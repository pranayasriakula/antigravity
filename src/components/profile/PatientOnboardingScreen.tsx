import React, { useState } from 'react';
import { User, Heart, Phone, MapPin, Languages, Droplet, ArrowLeft, Check, Sparkles, AlertCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { PatientProfile, Language } from '../../types';

interface PatientOnboardingScreenProps {
  onCompleted?: () => void;
  onBack?: () => void;
  initialData?: PatientProfile | null;
  isEditing?: boolean;
}

export const PatientOnboardingScreen: React.FC<PatientOnboardingScreenProps> = ({
  onCompleted,
  onBack,
  initialData,
  isEditing = false
}) => {
  const { updateProfile, language, setLanguage } = useApp();

  const [fullName, setFullName] = useState(initialData?.name || '');
  const [preferredName, setPreferredName] = useState(initialData?.preferredName || '');
  const [age, setAge] = useState<number | string>(initialData?.age || 70);
  const [gender, setGender] = useState<'female' | 'male' | 'other'>(initialData?.gender || 'female');
  const [bloodType, setBloodType] = useState(initialData?.bloodType || 'B+');
  const [prefLang, setPrefLang] = useState<Language>(initialData?.preferredLanguage || language || 'en');
  const [phone, setPhone] = useState(initialData?.phone || '');
  const [location, setLocation] = useState(initialData?.location || 'Guwahati, Assam');
  const [region, setRegion] = useState(initialData?.region || 'North Eastern Region (NER)');
  
  // Primary Caregiver / Emergency Contact
  const [caregiverName, setCaregiverName] = useState(initialData?.primaryCaregiver?.name || '');
  const [caregiverRelation, setCaregiverRelation] = useState(initialData?.primaryCaregiver?.relation || 'Daughter');
  const [caregiverPhone, setCaregiverPhone] = useState(initialData?.primaryCaregiver?.phone || '');
  const [caregiverEmail, setCaregiverEmail] = useState(initialData?.primaryCaregiver?.email || '');
  
  const [notes, setNotes] = useState(initialData?.notes || '');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const bloodTypes = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const trimmedName = fullName.trim();
    if (!trimmedName) {
      setErrorMsg(language === 'as' ? 'অনুগ্ৰহ কৰি আপোনাৰ সম্পূৰ্ণ নাম লিখক।' : language === 'hi' ? 'कृपया अपना पूरा नाम लिखें।' : 'Please enter full name.');
      return;
    }

    const numAge = Number(age);
    if (!numAge || numAge < 10 || numAge > 125) {
      setErrorMsg(language === 'as' ? 'অনুগ্ৰহ কৰি সঠিক বয়স লিখক (১০-১২৫)।' : language === 'hi' ? 'कृपया मान्य आयु दर्ज करें (10-125)।' : 'Please enter a valid age (10-125).');
      return;
    }

    const finalPreferredName = preferredName.trim() || trimmedName.split(' ')[0];

    const newProfile: PatientProfile = {
      name: trimmedName,
      preferredName: finalPreferredName,
      age: numAge,
      gender,
      bloodType,
      preferredLanguage: prefLang,
      phone: phone.trim(),
      location: location.trim() || 'Guwahati, Assam',
      region: region.trim() || 'North Eastern Region (NER)',
      avatarUrl: initialData?.avatarUrl || (gender === 'female' 
        ? 'https://images.unsplash.com/photo-1581579438747-1dc8d17bbce4?w=300&auto=format&fit=crop&q=80' 
        : 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80'),
      primaryCaregiver: {
        name: caregiverName.trim() || 'Primary Caregiver',
        relation: caregiverRelation.trim() || 'Family',
        phone: caregiverPhone.trim() || '+91 98640 00000',
        email: caregiverEmail.trim() || 'caregiver@mindcare.in',
      },
      notes: notes.trim() || 'Prefers gentle morning activities and family memories.'
    };

    updateProfile(newProfile);
    setLanguage(prefLang);

    if (onCompleted) {
      onCompleted();
    }
  };

  return (
    <div className="max-w-3xl mx-auto py-6 px-4 space-y-6 animate-fadeIn">
      {/* Top bar with back button */}
      <div className="flex items-center justify-between">
        {onBack && (
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-teal-700 dark:text-teal-400 hover:text-teal-900 dark:hover:text-teal-200 bg-teal-50 dark:bg-slate-800 px-3.5 py-2 rounded-xl border border-teal-200 dark:border-slate-700 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{language === 'as' ? 'উভতি যাওক' : language === 'hi' ? 'पीछे जाएँ' : 'Back to Roles'}</span>
          </button>
        )}
        <div className="text-right">
          <span className="text-xs uppercase font-extrabold bg-teal-100 dark:bg-teal-950/80 text-teal-800 dark:text-teal-300 px-3 py-1 rounded-full border border-teal-200 dark:border-teal-800">
            {isEditing ? 'Edit Profile' : 'Step 2: Patient Setup'}
          </span>
        </div>
      </div>

      {/* Header */}
      <div className="bg-gradient-to-r from-teal-800 via-teal-700 to-emerald-800 dark:from-teal-950 dark:via-slate-900 dark:to-emerald-950 text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-teal-700/50 dark:border-slate-800 space-y-2">
        <div className="flex items-center gap-2">
          <span className="text-3xl">👵</span>
          <h1 className="text-2xl sm:text-3xl font-extrabold">
            {isEditing 
              ? (language === 'as' ? 'ৰোগী প্ৰফাইল সম্পাদনা' : language === 'hi' ? 'मरीज़ प्रोफ़ाइल संपादित करें' : 'Edit Patient Profile')
              : (language === 'as' ? 'ৰোগী পঞ্জীয়ন / প্ৰফাইল' : language === 'hi' ? 'मरीज़ प्रोफ़ाइल सेटअप' : 'Patient Profile Setup')}
          </h1>
        </div>
        <p className="text-teal-100 dark:text-slate-300 text-xs sm:text-sm max-w-xl">
          {language === 'as'
            ? 'আপোনাৰ তথ্য প্ৰবিষ্ট কৰক যাতে আমি আপোনাৰ বাবে ব্যক্তিগতকৃত খেল আৰু কাৰ্যসূচী সজাব পাৰোঁ।'
            : language === 'hi'
            ? 'अपनी जानकारी दर्ज करें ताकि हम आपके लिए व्यक्तिगत खेल और दिनचर्या तैयार कर सकें।'
            : 'Enter your personal details to personalize cognitive exercises, voice memories, and daily routines.'}
        </p>
      </div>

      {/* Form Card */}
      <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border-2 border-teal-100 dark:border-slate-800 shadow-card space-y-6">
        {errorMsg && (
          <div className="p-4 bg-rose-50 dark:bg-rose-950/60 border border-rose-300 dark:border-rose-800 text-rose-800 dark:text-rose-200 text-xs sm:text-sm font-semibold rounded-2xl flex items-center gap-2">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Section 1: Basic Information */}
        <div className="space-y-4">
          <h2 className="text-base sm:text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-2">
            <User className="w-5 h-5 text-teal-600 dark:text-teal-400" />
            <span>Personal Information</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs uppercase font-bold text-slate-600 dark:text-slate-400 mb-1">
                Full Name *
              </label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Lakshmi Baruah"
                className="w-full px-4 py-3 rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-white text-sm font-medium focus:border-teal-500 focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs uppercase font-bold text-slate-600 dark:text-slate-400 mb-1">
                Preferred Name / Call Name
              </label>
              <input
                type="text"
                value={preferredName}
                onChange={(e) => setPreferredName(e.target.value)}
                placeholder="e.g. Lakshmi (Defaults to first name)"
                className="w-full px-4 py-3 rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-white text-sm font-medium focus:border-teal-500 focus:outline-none transition-colors"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs uppercase font-bold text-slate-600 dark:text-slate-400 mb-1">
                Age *
              </label>
              <input
                type="number"
                required
                min={10}
                max={125}
                value={age}
                onChange={(e) => setAge(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-white text-sm font-medium focus:border-teal-500 focus:outline-none transition-colors font-mono"
              />
            </div>

            <div>
              <label className="block text-xs uppercase font-bold text-slate-600 dark:text-slate-400 mb-1">
                Gender
              </label>
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value as any)}
                className="w-full px-4 py-3 rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-white text-sm font-medium focus:border-teal-500 focus:outline-none transition-colors cursor-pointer"
              >
                <option value="female">Female</option>
                <option value="male">Male</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-xs uppercase font-bold text-slate-600 dark:text-slate-400 mb-1 flex items-center gap-1">
                <Droplet className="w-3.5 h-3.5 text-rose-500" />
                <span>Blood Type</span>
              </label>
              <select
                value={bloodType}
                onChange={(e) => setBloodType(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-white text-sm font-medium focus:border-teal-500 focus:outline-none transition-colors cursor-pointer"
              >
                {bloodTypes.map((bt) => (
                  <option key={bt} value={bt}>{bt}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs uppercase font-bold text-slate-600 dark:text-slate-400 mb-1 flex items-center gap-1">
                <Languages className="w-3.5 h-3.5 text-teal-600" />
                <span>Preferred Language *</span>
              </label>
              <select
                value={prefLang}
                onChange={(e) => setPrefLang(e.target.value as Language)}
                className="w-full px-4 py-3 rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-white text-sm font-medium focus:border-teal-500 focus:outline-none transition-colors cursor-pointer"
              >
                <option value="en">English</option>
                <option value="as">অসমীয়া (Assamese)</option>
                <option value="hi">हिंदी (Hindi)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs uppercase font-bold text-slate-600 dark:text-slate-400 mb-1">
                Patient Contact Phone
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98640 11223"
                className="w-full px-4 py-3 rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-white text-sm font-medium focus:border-teal-500 focus:outline-none transition-colors font-mono"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs uppercase font-bold text-slate-600 dark:text-slate-400 mb-1 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-teal-600" />
                <span>City / Hometown</span>
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. Guwahati, Assam"
                className="w-full px-4 py-3 rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-white text-sm font-medium focus:border-teal-500 focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs uppercase font-bold text-slate-600 dark:text-slate-400 mb-1">
                Region / State
              </label>
              <input
                type="text"
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                placeholder="e.g. North Eastern Region (NER)"
                className="w-full px-4 py-3 rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-white text-sm font-medium focus:border-teal-500 focus:outline-none transition-colors"
              />
            </div>
          </div>
        </div>

        {/* Section 2: Primary Caregiver / Emergency Contact */}
        <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800">
          <h2 className="text-base sm:text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2">
            <Heart className="w-5 h-5 text-rose-600 dark:text-rose-400" />
            <span>Primary Caregiver & Emergency Contact</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs uppercase font-bold text-slate-600 dark:text-slate-400 mb-1">
                Caregiver Name *
              </label>
              <input
                type="text"
                required
                value={caregiverName}
                onChange={(e) => setCaregiverName(e.target.value)}
                placeholder="e.g. Priya Baruah"
                className="w-full px-4 py-3 rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-white text-sm font-medium focus:border-teal-500 focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs uppercase font-bold text-slate-600 dark:text-slate-400 mb-1">
                Relationship to Patient *
              </label>
              <input
                type="text"
                required
                value={caregiverRelation}
                onChange={(e) => setCaregiverRelation(e.target.value)}
                placeholder="e.g. Daughter, Son, Spouse, Nurse"
                className="w-full px-4 py-3 rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-white text-sm font-medium focus:border-teal-500 focus:outline-none transition-colors"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs uppercase font-bold text-slate-600 dark:text-slate-400 mb-1 flex items-center gap-1">
                <Phone className="w-3.5 h-3.5 text-teal-600" />
                <span>Caregiver Phone (SOS Dial Target) *</span>
              </label>
              <input
                type="tel"
                required
                value={caregiverPhone}
                onChange={(e) => setCaregiverPhone(e.target.value)}
                placeholder="+91 98640 12345"
                className="w-full px-4 py-3 rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-white text-sm font-medium focus:border-teal-500 focus:outline-none transition-colors font-mono"
              />
            </div>

            <div>
              <label className="block text-xs uppercase font-bold text-slate-600 dark:text-slate-400 mb-1">
                Caregiver Email
              </label>
              <input
                type="email"
                value={caregiverEmail}
                onChange={(e) => setCaregiverEmail(e.target.value)}
                placeholder="caregiver@mindcare.in"
                className="w-full px-4 py-3 rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-white text-sm font-medium focus:border-teal-500 focus:outline-none transition-colors"
              />
            </div>
          </div>
        </div>

        {/* Section 3: Personal Preferences / Notes */}
        <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800">
          <div>
            <label className="block text-xs uppercase font-bold text-slate-600 dark:text-slate-400 mb-1">
              Patient Habits & Calming Notes (Optional)
            </label>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Loves Assamese folk melodies by Dr. Bhupen Hazarika, morning Assam tea on the verandah, and looking at grandchildren photos."
              className="w-full px-4 py-3 rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-white text-sm font-medium focus:border-teal-500 focus:outline-none transition-colors"
            />
          </div>
        </div>

        {/* Submit Actions */}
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
            className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white font-extrabold text-sm sm:text-base rounded-2xl shadow-lg shadow-teal-600/30 flex items-center justify-center gap-2 active:scale-98 transition-all"
          >
            <Check className="w-5 h-5" />
            <span>{isEditing ? 'Save Profile Changes' : 'Complete Setup & Enter MindCare'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};
