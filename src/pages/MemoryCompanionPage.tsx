import React, { useState, useEffect, useRef } from 'react';
import { 
  Mic, 
  MicOff, 
  Send, 
  Sparkles, 
  Heart, 
  Home, 
  Plus, 
  Volume2, 
  VolumeX, 
  MapPin, 
  Music,
  Info
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ChatMessage, MemoryItem } from '../types';
import { speechService } from '../services/speechService';
import { processVoiceQuery } from '../services/voiceAssistant';
import { AudioButton } from '../components/common/AudioButton';
import { AddMemoryModal } from '../components/memory/AddMemoryModal';

export const MemoryCompanionPage: React.FC = () => {
  const { 
    memories, 
    routines, 
    profile, 
    language, 
    speak, 
    stopSpeaking, 
    isSpeaking,
    isDemoData
  } = useApp();

  const [isListening, setIsListening] = useState(false);
  const [inputText, setInputText] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isAddMemoryOpen, setIsAddMemoryOpen] = useState(false);
  const [sttError, setSttError] = useState<string | null>(null);
  const recognitionRef = useRef<any>(null);
  const chatBottomRef = useRef<HTMLDivElement>(null);

  const patientName = profile?.preferredName || profile?.name || 'Friend';
  const patientLocation = profile?.location || 'Guwahati';

  // Initialize initial greeting message
  useEffect(() => {
    let initialGreeting = `Hello ${patientName}! I am your memory companion. You can speak with me or ask about your family, your home in ${patientLocation}, your favorite music, or your daily schedule.`;
    if (language === 'as') {
      initialGreeting = `নমস্কাৰ ${patientName}! মই আপোনাৰ স্মৃতি সঙ্গী। আপুনি আপোনাৰ পৰিয়াল, ${patientLocation}ৰ ঘৰ, প্ৰিয় গান বা দৈনিক কামৰ বিষয়ে মোক সুধিব পাৰে।`;
    } else if (language === 'hi') {
      initialGreeting = `नमस्ते ${patientName} जी! मैं आपका स्मृति साथी हूँ। आप मुझसे अपने परिवार, घर, पसंदीदा संगीत या दिनचर्या के बारे में पूछ सकते हैं।`;
    }

    setMessages([
      {
        id: 'msg-welcome',
        sender: 'assistant',
        text: initialGreeting,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        language
      }
    ]);
  }, [language, patientName, patientLocation]);

  // Scroll to bottom when messages update
  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isListening]);

  // Quick suggestion chips
  const suggestionChips = [
    { label: language === 'as' ? 'প্ৰিয়া কোন?' : language === 'hi' ? 'प्रिया कौन है?' : 'Who is Priya?', query: 'Who is Priya?' },
    { label: language === 'as' ? 'ৰাহুল কোন?' : language === 'hi' ? 'राहुल कौन है?' : 'Who is Rahul?', query: 'Who is Rahul?' },
    { label: language === 'as' ? 'অনন্যা কোন?' : language === 'hi' ? 'अनन्या कौन है?' : 'Who is Ananya?', query: 'Who is Ananya?' },
    { label: language === 'as' ? 'মোৰ ঘৰ ক\'ত?' : language === 'hi' ? 'मेरा घर कहाँ है?' : 'Where is my family home?', query: 'Where is my family home?' },
    { label: language === 'as' ? 'মই কি ভাল পাওঁ?' : language === 'hi' ? 'मुझे क्या पसंद है?' : 'What do I like?', query: 'What do I like?' },
    { label: language === 'as' ? 'মোৰ পৰিয়ালৰ বিষয়ে কোৱা' : language === 'hi' ? 'मेरे परिवार के बारे में बताओ' : 'Tell me about my family', query: 'Tell me about my family' },
    { label: language === 'as' ? 'আজিৰ কাৰ্যসূচী কি?' : language === 'hi' ? 'आज की दिनचर्या क्या है?' : 'What is my routine today?', query: 'What is my routine today?' },
  ];

  const handleQuerySubmit = (queryText: string) => {
    if (!queryText.trim()) return;
    setSttError(null);

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: queryText.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      language
    };

    const botReply = processVoiceQuery(queryText, language, memories, routines, patientName);

    const assistantMsg: ChatMessage = {
      id: `bot-${Date.now()}`,
      sender: 'assistant',
      text: botReply.text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      language
    };

    setMessages(prev => [...prev, userMsg, assistantMsg]);
    setInputText('');

    speak(botReply.text, language);
  };

  const toggleListening = () => {
    setSttError(null);
    if (isListening) {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      setIsListening(false);
      return;
    }

    if (!speechService.isSttSupported()) {
      setSttError('Voice microphone recognition is not supported in this browser. Please use the text bar or quick chips below.');
      return;
    }

    const recognition = speechService.createRecognition(
      language,
      (transcript: string) => {
        setIsListening(false);
        handleQuerySubmit(transcript);
      },
      (error: string) => {
        setIsListening(false);
        setSttError(error);
      },
      () => {
        setIsListening(false);
      }
    );

    if (recognition) {
      recognitionRef.current = recognition;
      try {
        recognition.start();
        setIsListening(true);
      } catch (err) {
        setIsListening(false);
        setSttError('Microphone could not be started. Please type your query below.');
      }
    }
  };

  const peopleMemories = memories.filter((m: MemoryItem) => m.category === 'person');
  const otherMemories = memories.filter((m: MemoryItem) => m.category !== 'person');

  return (
    <div className="max-w-5xl mx-auto space-y-10">
      {/* Demo Notice */}
      {isDemoData && (
        <div className="bg-amber-50 dark:bg-amber-950/50 border-2 border-amber-400/60 rounded-2xl p-4 flex items-center justify-between gap-4 text-amber-900 dark:text-amber-200 text-sm shadow-sm animate-fadeIn">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-amber-400/20 rounded-xl text-amber-600 dark:text-amber-300">
              <Info className="w-5 h-5" />
            </div>
            <div>
              <span className="font-bold uppercase text-xs tracking-wider bg-amber-200 dark:bg-amber-800/60 px-2 py-0.5 rounded-md text-amber-950 dark:text-amber-100 mr-2">
                Demo Data Active
              </span>
              <span>Showing sample memories (Priya, Rahul, Ananya, Guwahati). Caregivers can add new memories anytime.</span>
            </div>
          </div>
        </div>
      )}

      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-teal-800 via-teal-700 to-emerald-800 dark:from-teal-950 dark:via-slate-900 dark:to-emerald-950 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border border-teal-700/50 dark:border-slate-800">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="p-2 bg-white/20 rounded-xl">
              <Sparkles className="w-6 h-6 text-amber-300" />
            </span>
            <span className="text-xs uppercase tracking-wider font-bold text-teal-200">
              {language === 'as' ? 'মাতৃভাষাৰ স্মৃতি সঙ্গী' : language === 'hi' ? 'आवाज़ और क्षेत्रीय स्मृति साथी' : 'Voice + Regional Memory Companion'}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <h1 className="text-3xl sm:text-4xl font-extrabold">
              {language === 'as' ? 'কথা পাতক আৰু মনত পেলাওক' : language === 'hi' ? 'मुझसे बात करें' : 'Talk to Me'}
            </h1>
            <AudioButton 
              textToSpeak={
                language === 'as'
                  ? 'কথা পাতক মঞ্চ। মাইক্ৰ\'ফোনত টিপি কথা কওক নাইবা তলৰ বুটামত স্পৰ্শ কৰক।'
                  : language === 'hi'
                  ? 'मुझसे बात करें। माइक पर टैप करके बोलें या नीचे दिए गए सुझावों को छुएं।'
                  : 'Talk to Me. Tap the large microphone to speak or choose from the quick questions below.'
              }
              size="sm"
            />
          </div>
          <p className="text-teal-100 dark:text-slate-300 text-sm sm:text-base max-w-xl mt-1">
            {language === 'as'
              ? 'আপোনাৰ মৰমৰ পৰিয়াল, গুৱাহাটীৰ ঘৰ আৰু প্ৰিয় স্মৃতিৰ বিষয়ে যিকোনো কথা সোধক।'
              : language === 'hi'
              ? 'अपने प्यारे परिवार, गुवाहाटी के घर और पसंदीदा यादों के बारे में बेझिझक पूछें।'
              : 'Ask naturally in English, Assamese, or Hindi about your loved ones, your home, or your daily joys.'}
          </p>
        </div>

        <button
          onClick={() => setIsAddMemoryOpen(true)}
          className="bg-amber-400 hover:bg-amber-300 text-teal-950 font-bold px-5 py-3 rounded-2xl shadow-lg flex items-center gap-2 transition-all active:scale-95 shrink-0"
        >
          <Plus className="w-5 h-5" />
          <span>{language === 'as' ? 'স্মৃতি যোগ কৰক' : language === 'hi' ? 'स्मृति जोड़ें' : 'Add Memory'}</span>
        </button>
      </div>

      {/* Large "Talk to Me" Voice Conversation Box */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border-2 border-teal-100 dark:border-slate-800 shadow-card p-6 sm:p-8 space-y-6">
        <div className="flex items-center justify-between border-b pb-4 border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-teal-100 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 flex items-center justify-center font-bold">
              🎙️
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-800 dark:text-white">
                {language === 'as' ? 'স্মৃতি কথোপকথন' : language === 'hi' ? 'स्मृति बातचीत' : 'Voice Companion'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Supports English • অসমীয়া (Assamese) • हिंदी (Hindi)
              </p>
            </div>
          </div>

          {isSpeaking && (
            <button
              onClick={stopSpeaking}
              className="bg-amber-100 dark:bg-amber-950/80 text-amber-900 dark:text-amber-200 hover:bg-amber-200 border border-amber-300 dark:border-amber-700 px-3.5 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 animate-pulse"
            >
              <VolumeX className="w-4 h-4" />
              <span>Stop Speaking</span>
            </button>
          )}
        </div>

        {/* Conversation Stream */}
        <div className="space-y-4 max-h-[360px] overflow-y-auto pr-2">
          {messages.map((msg) => {
            const isUser = msg.sender === 'user';
            return (
              <div
                key={msg.id}
                className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}
              >
                {!isUser && (
                  <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-teal-600 to-emerald-500 text-white flex items-center justify-center font-bold shrink-0 shadow-sm mt-1">
                    🧠
                  </div>
                )}
                <div
                  className={`max-w-[85%] sm:max-w-[75%] p-4 sm:p-5 rounded-3xl shadow-sm text-base leading-relaxed ${
                    isUser
                      ? 'bg-teal-600 text-white rounded-br-none'
                      : 'bg-slate-50 dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 rounded-bl-none'
                  }`}
                >
                  <p className="font-medium">{msg.text}</p>
                  <div className="flex items-center justify-between gap-4 mt-2 pt-1 border-t border-black/5 dark:border-white/5 text-[11px] opacity-75">
                    <span>{msg.timestamp}</span>
                    {!isUser && (
                      <button
                        onClick={() => speak(msg.text, language)}
                        className="hover:underline flex items-center gap-1 text-teal-800 dark:text-teal-300 font-bold"
                        title="Replay audio"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        <span>Listen again</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
          <div ref={chatBottomRef} />
        </div>

        {/* Large Central Microphone Button */}
        <div className="flex flex-col items-center justify-center py-4 bg-teal-50/60 dark:bg-slate-800/40 rounded-3xl border border-teal-100/80 dark:border-slate-800">
          <button
            onClick={toggleListening}
            className={`relative w-24 h-24 sm:w-28 sm:h-28 rounded-full flex flex-col items-center justify-center shadow-xl transition-all duration-300 transform active:scale-95 ${
              isListening
                ? 'bg-gradient-to-tr from-rose-500 to-red-600 text-white ring-8 ring-red-200 dark:ring-red-900/50 animate-listening-pulse'
                : 'bg-gradient-to-tr from-teal-600 to-emerald-600 hover:from-teal-500 hover:to-emerald-500 text-white hover:shadow-glow'
            }`}
            aria-label={isListening ? 'Stop listening' : 'Start speaking'}
          >
            {isListening ? (
              <>
                <MicOff className="w-10 h-10 sm:w-12 sm:h-12" />
                <span className="text-[10px] font-bold uppercase tracking-wider mt-1">Listening</span>
              </>
            ) : (
              <>
                <Mic className="w-10 h-10 sm:w-12 sm:h-12" />
                <span className="text-[10px] font-bold uppercase tracking-wider mt-1">Tap & Speak</span>
              </>
            )}
          </button>
          
          <p className="text-sm font-semibold text-slate-700 dark:text-slate-200 mt-3 text-center">
            {isListening
              ? (language === 'as' ? 'শুনি আছোঁ... অনুগ্ৰহ কৰি কওক' : language === 'hi' ? 'सुन रहा हूँ... बोलिए' : 'Listening now... Speak freely')
              : (language === 'as' ? 'কথা ক\'বলৈ মাইকত টিপক' : language === 'hi' ? 'बोलने के लिए माइक दबाएं' : 'Tap microphone to speak aloud')}
          </p>

          {sttError && (
            <p className="text-xs text-amber-800 dark:text-amber-200 bg-amber-100 dark:bg-amber-950/80 border border-amber-300 dark:border-amber-700 px-3 py-1.5 rounded-xl mt-2 max-w-md text-center">
              ⚠️ {sttError}
            </p>
          )}
        </div>

        {/* Quick Suggestion Chips */}
        <div className="space-y-2">
          <p className="text-xs uppercase font-bold tracking-wider text-slate-500 dark:text-slate-400">
            {language === 'as' ? 'দ্ৰুত প্ৰশ্নসমূহ (Quick Questions)' : language === 'hi' ? 'त्वरित प्रश्न' : 'Or tap a question to ask:'}
          </p>
          <div className="flex flex-wrap gap-2">
            {suggestionChips.map((chip, idx) => (
              <button
                key={idx}
                onClick={() => handleQuerySubmit(chip.query)}
                className="bg-white dark:bg-slate-800 hover:bg-teal-50 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 hover:text-teal-800 dark:hover:text-teal-300 border-2 border-slate-200 dark:border-slate-700 hover:border-teal-400 dark:hover:border-teal-500 px-4 py-2 rounded-2xl text-xs sm:text-sm font-semibold shadow-sm transition-all active:scale-95"
              >
                {chip.label}
              </button>
            ))}
          </div>
        </div>

        {/* Text Input Fallback */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleQuerySubmit(inputText);
          }}
          className="flex items-center gap-2 pt-2"
        >
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder={
              language === 'as'
                ? 'ইয়াত প্ৰশ্ন লিখক (যেনে: প্ৰিয়া কোন?)...'
                : language === 'hi'
                ? 'यहाँ प्रश्न लिखें (जैसे: राहुल कौन है?)...'
                : 'Type your question here (e.g. Who is Priya?)...'
            }
            className="flex-1 px-4 sm:px-5 py-3.5 rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 focus:border-teal-500 focus:outline-none text-slate-800 dark:text-white text-sm sm:text-base font-medium shadow-inner"
          />
          <button
            type="submit"
            disabled={!inputText.trim()}
            className="p-3.5 bg-teal-600 hover:bg-teal-700 disabled:opacity-50 text-white rounded-2xl shadow-md transition-colors"
            aria-label="Send query"
          >
            <Send className="w-5 h-5" />
          </button>
        </form>
      </div>

      {/* People I Remember Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 rounded-2xl">
              <Heart className="w-6 h-6 fill-rose-500/20" />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-800 dark:text-white">
                {language === 'as' ? 'মোৰ আত্মীয়-স্বজন (People I Remember)' : language === 'hi' ? 'जिन्हें मैं याद रखता हूँ' : 'People I Remember'}
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">
                {language === 'as' ? 'পৰিয়ালৰ মৰমৰ মুখবোৰ' : language === 'hi' ? 'प्यारे परिवार के सदस्य' : 'Cherished faces and relationships'}
              </p>
            </div>
          </div>
          <AudioButton 
            textToSpeak={
              language === 'as'
                ? 'মোৰ আত্মীয়-স্বজনৰ তালিকা। প্ৰতিখন কাৰ্ডত স্পৰ্শ কৰি তেওঁলোকৰ কথা শুনক।'
                : language === 'hi'
                ? 'परिवार के सदस्यों की सूची। कार्ड पर टैप करके उनके बारे में सुनें।'
                : 'People I Remember. Tap any card to hear comforting memories of your loved ones.'
            } 
            size="sm" 
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {peopleMemories.map((person: MemoryItem) => {
            const memoryToSpeak = language === 'as' && person.regionalTranslations?.as
              ? `${person.regionalTranslations.as.name || person.name} (${person.regionalTranslations.as.relationship || person.relationship}). ${person.regionalTranslations.as.text}`
              : language === 'hi' && person.regionalTranslations?.hi
              ? `${person.regionalTranslations.hi.name || person.name} (${person.regionalTranslations.hi.relationship || person.relationship}). ${person.regionalTranslations.hi.text}`
              : `${person.name} (${person.relationship}). ${person.memoryText}`;

            return (
              <div
                key={person.id}
                onClick={() => {}}
                className="bg-white dark:bg-slate-900 rounded-3xl border-2 border-teal-100 dark:border-slate-800 hover:border-teal-400 dark:hover:border-teal-500 p-5 shadow-card hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
              >
                <div>
                  <div className="relative mb-4">
                    <img
                      src={person.imageUrl}
                      alt={person.name}
                      className="w-full h-48 object-cover rounded-2xl shadow-inner group-hover:scale-[1.02] transition-transform"
                    />
                    <span className="absolute bottom-3 left-3 bg-teal-900/85 backdrop-blur-md text-white text-xs font-bold px-3 py-1 rounded-full">
                      {person.relationship}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-xl font-bold text-slate-800 dark:text-white group-hover:text-teal-700 dark:group-hover:text-teal-400">
                      {language === 'as' && person.regionalTranslations?.as?.name
                        ? person.regionalTranslations.as.name
                        : language === 'hi' && person.regionalTranslations?.hi?.name
                        ? person.regionalTranslations.hi.name
                        : person.name}
                    </h3>
                    <AudioButton textToSpeak={memoryToSpeak} size="sm" />
                  </div>

                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                    {language === 'as' && person.regionalTranslations?.as?.text
                      ? person.regionalTranslations.as.text
                      : language === 'hi' && person.regionalTranslations?.hi?.text
                      ? person.regionalTranslations.hi.text
                      : person.memoryText}
                  </p>
                </div>

                {person.dateInfo && (
                  <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs font-semibold text-teal-700 dark:text-teal-400">
                    ✨ {person.dateInfo}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* My Memories & Precious Places Section */}
      <div className="space-y-4 pt-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 rounded-2xl">
              <Home className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-800 dark:text-white">
                {language === 'as' ? 'মোৰ প্ৰিয় স্থান আৰু স্মৃতি' : language === 'hi' ? 'मेरी यादें और पसंदीदा स्थान' : 'My Memories & Places'}
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">
                {language === 'as' ? 'ঘৰ আৰু আনন্দদায়ক কৰ্ম' : language === 'hi' ? 'गुवाहाटी का घर और पसंदीदा गतिविधियां' : 'Home in Guwahati and favorite everyday moments'}
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {otherMemories.map((mem: MemoryItem) => {
            const memoryToSpeak = language === 'as' && mem.regionalTranslations?.as
              ? `${mem.regionalTranslations.as.name || mem.name}. ${mem.regionalTranslations.as.text}`
              : language === 'hi' && mem.regionalTranslations?.hi
              ? `${mem.regionalTranslations.hi.name || mem.name}. ${mem.regionalTranslations.hi.text}`
              : `${mem.name}. ${mem.memoryText}`;

            return (
              <div
                key={mem.id}
                onClick={() => {}}
                className="bg-white dark:bg-slate-900 rounded-3xl border-2 border-amber-100 dark:border-slate-800 hover:border-amber-400 dark:hover:border-amber-500 p-5 shadow-card hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
              >
                <div>
                  <div className="relative mb-4">
                    <img
                      src={mem.imageUrl}
                      alt={mem.name}
                      className="w-full h-44 object-cover rounded-2xl shadow-inner group-hover:scale-[1.02] transition-transform"
                    />
                    <span className="absolute bottom-3 left-3 bg-amber-900/85 backdrop-blur-md text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                      {mem.category === 'place' ? <MapPin className="w-3 h-3" /> : <Music className="w-3 h-3" />}
                      <span>{mem.relationship || mem.category}</span>
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-lg sm:text-xl font-bold text-slate-800 dark:text-white group-hover:text-amber-700 dark:group-hover:text-amber-400">
                      {language === 'as' && mem.regionalTranslations?.as?.name
                        ? mem.regionalTranslations.as.name
                        : language === 'hi' && mem.regionalTranslations?.hi?.name
                        ? mem.regionalTranslations.hi.name
                        : mem.name}
                    </h3>
                    <AudioButton textToSpeak={memoryToSpeak} size="sm" />
                  </div>

                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                    {language === 'as' && mem.regionalTranslations?.as?.text
                      ? mem.regionalTranslations.as.text
                      : language === 'hi' && mem.regionalTranslations?.hi?.text
                      ? mem.regionalTranslations.hi.text
                      : mem.memoryText}
                  </p>
                </div>

                {mem.regionalContext && (
                  <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs font-semibold text-amber-700 dark:text-amber-400">
                    📍 {mem.regionalContext}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Add Memory Modal */}
      <AddMemoryModal isOpen={isAddMemoryOpen} onClose={() => setIsAddMemoryOpen(false)} />
    </div>
  );
};
