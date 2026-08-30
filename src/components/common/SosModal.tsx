import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Phone, AlertTriangle, X, Heart, Shield, Settings, AlertCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface SosModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SosModal: React.FC<SosModalProps> = ({ isOpen, onClose }) => {
  const { primaryContact, emergencyHelpline, language, setViewMode } = useApp();
  const navigate = useNavigate();

  if (!isOpen) return null;

  const handleManageContacts = () => {
    onClose();
    setViewMode('caregiver');
    navigate('/caregiver');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border-4 border-red-500/30 text-slate-800 dark:text-slate-100 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          aria-label="Close modal"
        >
          <X className="w-7 h-7" />
        </button>

        <div className="flex items-center gap-3 text-red-600 dark:text-red-400 mb-5">
          <div className="p-3 bg-red-100 dark:bg-red-950/60 rounded-2xl">
            <AlertTriangle className="w-8 h-8" />
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              {language === 'as' ? 'জৰুৰীকালীন সাহায্য' : language === 'hi' ? 'आपातकालीन सहायता' : 'Emergency Assistance'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              {language === 'as' ? 'সরাসৰি আপোনাৰ পৰিয়াল আৰু সাহায্য নম্বৰত যোগাযোগ কৰক' : language === 'hi' ? 'परिवार या हेल्पलाइन से तुरंत संपर्क करें' : 'Direct emergency dial for family & support'}
            </p>
          </div>
        </div>

        <div className="space-y-4 my-6">
          {/* Primary Caregiver Contact Card */}
          {primaryContact ? (
            <div className="bg-gradient-to-r from-teal-700 to-emerald-700 dark:from-teal-800 dark:to-emerald-900 text-white rounded-2xl p-5 shadow-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <div className="p-3 bg-white/20 rounded-xl shrink-0 mt-0.5 sm:mt-0">
                  <Heart className="w-6 h-6 text-white fill-white/40" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] uppercase tracking-wider font-bold text-teal-200">
                      {language === 'as' ? 'প্ৰাথমিক যত্নকাৰী' : language === 'hi' ? 'मुख्य देखभालकर्ता' : 'Primary Caregiver'}
                    </span>
                    {primaryContact.isDemo && (
                      <span className="text-[10px] bg-amber-400 text-slate-950 font-bold px-2 py-0.5 rounded-full">
                        Demo contact
                      </span>
                    )}
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold mt-0.5">
                    {primaryContact.name}
                  </h3>
                  <p className="text-xs text-teal-100 font-medium">
                    {primaryContact.relationship}
                  </p>
                  <p className="text-sm font-mono font-bold text-white mt-1">
                    {primaryContact.phone}
                  </p>
                </div>
              </div>

              <a
                href={`tel:${primaryContact.phone.replace(/[^0-9+]/g, '')}`}
                className="w-full sm:w-auto bg-white hover:bg-teal-50 text-teal-800 font-bold px-5 py-3 rounded-xl shadow flex items-center justify-center gap-2 active:scale-95 transition-transform shrink-0"
              >
                <Phone className="w-4 h-4 fill-teal-800" />
                <span>Call Caregiver</span>
              </a>
            </div>
          ) : (
            <div className="bg-slate-100 dark:bg-slate-800/80 border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-2xl p-5 text-center space-y-3">
              <AlertCircle className="w-8 h-8 text-amber-500 mx-auto" />
              <div>
                <h4 className="font-bold text-slate-700 dark:text-slate-200">
                  No Emergency Contact Configured
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Configure a primary caregiver phone number in the Caregiver Portal.
                </p>
              </div>
              <button
                onClick={handleManageContacts}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold rounded-xl transition-colors"
              >
                <Settings className="w-3.5 h-3.5" />
                <span>Manage Emergency Contacts</span>
              </button>
            </div>
          )}

          {/* Emergency Helpline Card */}
          {emergencyHelpline && emergencyHelpline.isConfigured ? (
            <div className="bg-gradient-to-r from-red-700 to-rose-700 dark:from-red-800 dark:to-rose-900 text-white rounded-2xl p-5 shadow-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <div className="p-3 bg-white/20 rounded-xl shrink-0 mt-0.5 sm:mt-0">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] uppercase tracking-wider font-bold text-red-200">
                      Emergency Helpline
                    </span>
                    {emergencyHelpline.isDemo && (
                      <span className="text-[10px] bg-amber-400 text-slate-950 font-bold px-2 py-0.5 rounded-full">
                        Demo helpline
                      </span>
                    )}
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold mt-0.5">
                    {emergencyHelpline.name}
                  </h3>
                  <p className="text-sm font-mono font-bold text-white mt-1">
                    Dial: {emergencyHelpline.phone}
                  </p>
                </div>
              </div>

              <a
                href={`tel:${emergencyHelpline.phone.replace(/[^0-9+]/g, '')}`}
                className="w-full sm:w-auto bg-white hover:bg-red-50 text-red-700 font-bold px-5 py-3 rounded-xl shadow flex items-center justify-center gap-2 active:scale-95 transition-transform shrink-0"
              >
                <Phone className="w-4 h-4 fill-red-700" />
                <span>Call Helpline</span>
              </a>
            </div>
          ) : (
            <div className="bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-2xl p-4 flex items-center justify-between gap-3 text-slate-500 dark:text-slate-400 text-sm">
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-slate-400" />
                <span>Emergency helpline not configured</span>
              </div>
              <button
                disabled
                className="px-4 py-2 bg-slate-200 dark:bg-slate-700 text-slate-400 dark:text-slate-500 rounded-xl text-xs font-bold cursor-not-allowed"
              >
                Disabled
              </button>
            </div>
          )}
        </div>

        {/* Footer actions */}
        <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
          <button
            onClick={handleManageContacts}
            className="text-teal-700 dark:text-teal-400 hover:underline font-semibold flex items-center gap-1"
          >
            <Settings className="w-3.5 h-3.5" />
            <span>Manage Contacts</span>
          </button>
          <button
            onClick={onClose}
            className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white font-medium py-1.5 px-4 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
