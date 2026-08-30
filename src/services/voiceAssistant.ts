import { Language, MemoryItem, RoutineItem } from '../types';

export interface AssistantResponse {
  text: string;
  matchedMemory?: MemoryItem;
  intent: 'person' | 'place' | 'activity' | 'family' | 'routine' | 'comfort' | 'greeting' | 'general';
}

export function processVoiceQuery(
  rawQuery: string,
  language: Language,
  memories: MemoryItem[],
  routines: RoutineItem[],
  patientName: string = 'Lakshmi'
): AssistantResponse {
  const query = rawQuery.toLowerCase().trim();

  // 1. PRIYA INTENT
  if (
    query.includes('priya') || 
    query.includes('প্ৰিয়া') || 
    query.includes('daughter') || 
    query.includes('জীয়াৰী') || 
    query.includes('बेटी')
  ) {
    const priyaMem = memories.find(m => m.name.toLowerCase().includes('priya'));
    if (language === 'as') {
      return {
        text: `প্ৰিয়া আপোনাৰ মৰমৰ জীয়াৰী। তেওঁ প্ৰতি দেওবাৰে আপোনাক দেখা কৰিবলৈ আহে আৰু সুস্বাদু পিঠা লৈ আহে।`,
        matchedMemory: priyaMem,
        intent: 'person'
      };
    }
    if (language === 'hi') {
      return {
        text: `प्रिया आपकी बेटी हैं। वह हर रविवार आपसे मिलने आती हैं और आपके लिए मीठी पीठा लाती हैं।`,
        matchedMemory: priyaMem,
        intent: 'person'
      };
    }
    return {
      text: `Priya is your loving daughter. She visits you every Sunday and brings sweet traditional pithas to share.`,
      matchedMemory: priyaMem,
      intent: 'person'
    };
  }

  // 2. RAHUL INTENT
  if (
    query.includes('rahul') || 
    query.includes('ৰাহুল') || 
    query.includes('son') || 
    query.includes('পুত্ৰ') || 
    query.includes('बेटा')
  ) {
    const rahulMem = memories.find(m => m.name.toLowerCase().includes('rahul'));
    if (language === 'as') {
      return {
        text: `ৰাহুল আপোনাৰ পুত্ৰ। তেওঁ বেংগালুৰুৰ পৰা কালি ফোন কৰি আপোনাৰ মৰমৰ খবৰ লৈছিল।`,
        matchedMemory: rahulMem,
        intent: 'person'
      };
    }
    if (language === 'hi') {
      return {
        text: `राहुल आपके बेटे हैं। उन्होंने कल ही फोन करके आपका हालचाल पूछा था और आपको बहुत याद कर रहे थे।`,
        matchedMemory: rahulMem,
        intent: 'person'
      };
    }
    return {
      text: `Rahul is your son. He called yesterday from Bengaluru to ask how you are doing and sent his warmest love.`,
      matchedMemory: rahulMem,
      intent: 'person'
    };
  }

  // 3. ANANYA INTENT
  if (
    query.includes('ananya') || 
    query.includes('অনন্যা') || 
    query.includes('granddaughter') || 
    query.includes('নাতিনী') || 
    query.includes('पोती')
  ) {
    const ananyaMem = memories.find(m => m.name.toLowerCase().includes('ananya'));
    if (language === 'as') {
      return {
        text: `অনন্যা আপোনাৰ মৰমৰ ৭ বছৰীয়া নাতিনী। তাই ৰঙীন ফুল আৰু পখিলাৰ ছবি আঁকি আপোনাক উপহাৰ দি বৰ ভাল পায়।`,
        matchedMemory: ananyaMem,
        intent: 'person'
      };
    }
    if (language === 'hi') {
      return {
        text: `अनन्या आपकी 7 साल की पोती है। वह रंग-बिरंगे फूल और तितलियाँ बनाकर आपको दिखाना बहुत पसंद करती है।`,
        matchedMemory: ananyaMem,
        intent: 'person'
      };
    }
    return {
      text: `Ananya is your 7-year-old granddaughter. She loves drawing colorful flowers, butterflies and nature scenery for you.`,
      matchedMemory: ananyaMem,
      intent: 'person'
    };
  }

  // 4. GUWAHATI / FAMILY HOME INTENT
  if (
    query.includes('home') || 
    query.includes('guwahati') || 
    query.includes('live') || 
    query.includes('house') || 
    query.includes('ঘৰ') || 
    query.includes('গুৱাহাটী') || 
    query.includes('घर')
  ) {
    const homeMem = memories.find(m => m.category === 'place');
    if (language === 'as') {
      return {
        text: `আপোনাৰ মৰমৰ পৰিয়ালৰ ঘৰ গুৱাহাটীৰ শিলপুখুৰীত অৱস্থিত। ইয়াত ব্ৰহ্মপুত্ৰৰ শীতল বতাহ আৰু সুন্দৰ ফুলনি আছে।`,
        matchedMemory: homeMem,
        intent: 'place'
      };
    }
    if (language === 'hi') {
      return {
        text: `आपका पारिवारिक घर गुवाहाटी के सिलपुखुरी में है, जहाँ ब्रह्मपुत्र की ठंडी हवा और सुंदर बगीचा है।`,
        matchedMemory: homeMem,
        intent: 'place'
      };
    }
    return {
      text: `Your serene family home is in Silpukhuri, Guwahati, Assam, where you enjoy peaceful breezes from the Brahmaputra river and beautiful garden orchids.`,
      matchedMemory: homeMem,
      intent: 'place'
    };
  }

  // 5. PREFERENCES / MUSIC / TEA / HOBBIES INTENT
  if (
    query.includes('like') || 
    query.includes('music') || 
    query.includes('song') || 
    query.includes('tea') || 
    query.includes('hobby') || 
    query.includes('ভাল') || 
    query.includes('গান') || 
    query.includes('পছন্দ') || 
    query.includes('पसंद') || 
    query.includes('गाना')
  ) {
    const musicMem = memories.find(m => m.category === 'activity');
    if (language === 'as') {
      return {
        text: `আপুনি ড° ভূপেন হাজৰিকাৰ কালজয়ী গীত, বাঁহীৰ সুৰ আৰু বাৰাণ্ডাত বহি পুৱাৰ অসম চাহৰ কাপ খাই বৰ ভাল পায়।`,
        matchedMemory: musicMem,
        intent: 'activity'
      };
    }
    if (language === 'hi') {
      return {
        text: `आपको डॉ. भूपेन हजारिका के मधुर गीत, बांसुरी की धुन और सुबह की ताज़ा असम चाय पीना बहुत पसंद है।`,
        matchedMemory: musicMem,
        intent: 'activity'
      };
    }
    return {
      text: `You love listening to Dr. Bhupen Hazarika's evergreen melodies, relaxing afternoon flute music, and savoring fresh Assam CTC tea on the morning verandah.`,
      matchedMemory: musicMem,
      intent: 'activity'
    };
  }

  // 6. TELL ME ABOUT MY FAMILY INTENT
  if (
    query.includes('family') || 
    query.includes('people') || 
    query.includes('পৰিয়াল') || 
    query.includes('পরিবার') || 
    query.includes('परिवार')
  ) {
    if (language === 'as') {
      return {
        text: `আপোনাৰ সুন্দৰ পৰিয়ালত আছে আপোনাৰ জীয়াৰী প্ৰিয়া যিয়ে দেওবাৰে আহে, পুত্ৰ ৰাহুল যিয়ে কালি ফোন কৰিছিল, আৰু নাতিনী অনন্যা যিয়ে ছবি আঁকে।`,
        intent: 'family'
      };
    }
    if (language === 'hi') {
      return {
        text: `आपके प्यारे परिवार में आपकी बेटी प्रिया (जो हर रविवार आती हैं), बेटे राहुल (जिन्होंने कल फोन किया था), और पोती अनन्या हैं।`,
        intent: 'family'
      };
    }
    return {
      text: `Your loving family includes your daughter Priya (who visits every Sunday), your son Rahul (who called yesterday), and your sweet granddaughter Ananya!`,
      intent: 'family'
    };
  }

  // 7. ROUTINE / MEDICINE / SCHEDULE INTENT
  if (
    query.includes('routine') || 
    query.includes('medicine') || 
    query.includes('schedule') || 
    query.includes('today') || 
    query.includes('ঔষধ') || 
    query.includes('কাৰ্যসূচী') || 
    query.includes('दवाई') || 
    query.includes('दिनचर्या')
  ) {
    const completed = routines.filter(r => r.completed).length;
    const remaining = routines.filter(r => !r.completed);
    const nextItem = remaining[0];

    if (language === 'as') {
      const nextTxt = nextItem ? `পৰৱৰ্তী কাৰ্যসূচী: ${nextItem.time} ত ${nextItem.title}।` : `আজিৰ সকলো কাৰ্যসূচী সম্পূৰ্ণ হৈছে!`;
      return {
        text: `আজি আপুনি ${routines.length} টাৰ ভিতৰত ${completed} টা কাৰ্যসূচী সমাপ্ত কৰিছে। ${nextTxt}`,
        intent: 'routine'
      };
    }
    if (language === 'hi') {
      const nextTxt = nextItem ? `अगला कार्यक्रम: ${nextItem.time} पर ${nextItem.title} है।` : `आज के सभी कार्य पूरे हो चुके हैं!`;
      return {
        text: `आज आपने ${routines.length} में से ${completed} कार्य पूरे कर लिए हैं। ${nextTxt}`,
        intent: 'routine'
      };
    }
    const nextTxt = nextItem ? `Next up is ${nextItem.title} scheduled for ${nextItem.time}.` : `All scheduled activities for today are completed!`;
    return {
      text: `You have completed ${completed} out of ${routines.length} routine items today. ${nextTxt}`,
      intent: 'routine'
    };
  }

  // 8. COMFORT / EMOTIONAL SUPPORT INTENT
  if (
    query.includes('confused') || 
    query.includes('lost') || 
    query.includes('sad') || 
    query.includes('scared') || 
    query.includes('lonely') || 
    query.includes('ভয়') || 
    query.includes('উদ্বিগ্ন') || 
    query.includes('डर') || 
    query.includes('परेशान')
  ) {
    if (language === 'as') {
      return {
        text: `${patientName}, আপুনি আপোনাৰ নিৰাপদ আৰু মৰমৰ ঘৰত আছে। আপোনাৰ পৰিয়ালে আপোনাক বহুত ভাল পায়। শান্ত হৈ উশাহ লওক, মই সদায় আপোনাৰ লগত আছোঁ।`,
        intent: 'comfort'
      };
    }
    if (language === 'hi') {
      return {
        text: `${patientName} जी, आप अपने सुरक्षित और प्यारे घर में हैं। आपका परिवार आपसे बहुत प्यार करता है। आप बिल्कुल सुरक्षित हैं।`,
        intent: 'comfort'
      };
    }
    return {
      text: `${patientName}, you are safe and cherished in your comfortable home. Your daughter Priya and son Rahul love you deeply. Take a gentle breath, I am here with you.`,
      intent: 'comfort'
    };
  }

  // 9. GREETING INTENT
  if (
    query.includes('hello') || 
    query.includes('hi') || 
    query.includes('morning') || 
    query.includes('evening') || 
    query.includes('নমস্কাৰ') || 
    query.includes('नमस्ते')
  ) {
    if (language === 'as') {
      return {
        text: `নমস্কাৰ ${patientName}! আজি আপোনাৰ দিনটো আনন্দময় হওক। আপুনি কিবা জানিব বিচাৰে নেকি?`,
        intent: 'greeting'
      };
    }
    if (language === 'hi') {
      return {
        text: `नमस्ते ${patientName} जी! आशा है आपका दिन बहुत अच्छा बीत रहा है। मैं आपकी क्या मदद कर सकता हूँ?`,
        intent: 'greeting'
      };
    }
    return {
      text: `Hello ${patientName}! Wonderful to talk with you. How can I brighten your day or assist with your memories?`,
      intent: 'greeting'
    };
  }

  // 10. DEFAULT SUPPORTIVE FALLBACK
  if (language === 'as') {
    return {
      text: `মই বুজি পাইছোঁ। আপুনি আপোনাৰ পৰিয়াল (প্ৰিয়া, ৰাহুল, অনন্যা), গুৱাহাটীৰ ঘৰ, প্ৰিয় গান বা আজিৰ কাৰ্যসূচীৰ বিষয়ে মোক সুধিব পাৰে।`,
      intent: 'general'
    };
  }
  if (language === 'hi') {
    return {
      text: `मैं समझ गया। आप मुझसे अपने परिवार (प्रिया, राहुल, अनन्या), घर, पसंदीदा संगीत या आज की दिनचर्या के बारे में पूछ सकते हैं।`,
      intent: 'general'
    };
  }
  return {
    text: `I'm here for you, ${patientName}. You can ask me about your family (Priya, Rahul, Ananya), your home in Guwahati, your favorite music, or today's daily schedule.`,
    intent: 'general'
  };
}
