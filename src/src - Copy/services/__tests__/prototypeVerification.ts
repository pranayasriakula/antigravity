import { storageService } from '../storage';
import { processVoiceQuery } from '../voiceAssistant';

function assert(condition: boolean, message: string) {
  if (!condition) {
    console.error(`❌ ASSERTION FAILED: ${message}`);
    throw new Error(`Assertion failed: ${message}`);
  } else {
    console.log(`✅ PASS: ${message}`);
  }
}

console.log('====================================================');
console.log('🧪 RUNNING SIH PROTOTYPE ENHANCEMENT VERIFICATION SUITE');
console.log('====================================================\n');

// ---------------------------------------------------------
// TEST A: FRESH START / CLEAN STORAGE STATE
// ---------------------------------------------------------
console.log('--- TEST A: Fresh Start Verification ---');
storageService.resetData();

const freshGames = storageService.getGameResults();
assert(freshGames.length === 0, 'Fresh application starts with ZERO fake historical games');

const freshMetrics = storageService.getCognitiveMetrics();
assert(freshMetrics.hasPlayedAnyGame === false, 'Fresh state hasPlayedAnyGame is false');
assert(freshMetrics.totalGamesPlayed === 0, 'Fresh state totalGamesPlayed is 0');
assert(freshMetrics.memoryPerformance === 0, 'Fresh state memoryPerformance is 0%');
assert(freshMetrics.performanceTrend.length === 0, 'Fresh state performanceTrend array is empty');
assert(storageService.isDemoData() === false, 'Fresh state isDemoData is false');

// ---------------------------------------------------------
// TEST B: EXPLICIT LOAD DEMO DATA
// ---------------------------------------------------------
console.log('\n--- TEST B: Explicit Load Demo Data ---');
storageService.loadDemoData();

const demoGames = storageService.getGameResults();
assert(demoGames.length > 0, `Demo data loaded successfully with ${demoGames.length} records`);
assert(storageService.isDemoData() === true, 'isDemoData is true after explicit Load Demo Data');

const demoMetrics = storageService.getCognitiveMetrics();
assert(demoMetrics.hasPlayedAnyGame === true, 'Metrics reflect active game sessions');
assert(demoMetrics.performanceTrend.length === demoGames.length, 'Trend chart data matches session count');
assert(demoMetrics.cognitiveActivityScore > 0, `Cognitive Activity Score calculated: ${demoMetrics.cognitiveActivityScore}/100`);

// ---------------------------------------------------------
// TEST C: PLAYING A REAL GAME (LIVE GAMEPLAY PRESERVATION)
// ---------------------------------------------------------
console.log('\n--- TEST C: Real Gameplay Persistence ---');
const priorCount = storageService.getGameResults().length;
const realGameResult = storageService.saveGameResult({
  gameType: 'memory-match',
  gameName: 'Memory Match',
  score: 95,
  accuracy: 95,
  difficulty: 2,
  moves: 10,
  timeSpentSeconds: 45,
  feedback: 'Live test game played by user'
});

assert(realGameResult.isDemo === false, 'Live game result is marked isDemo: false (REAL patient data)');
const afterGames = storageService.getGameResults();
assert(afterGames.length === priorCount + 1, 'Live game result is appended to existing records without data loss');
assert(afterGames[0].id === realGameResult.id, 'Live game result is the newest record in history');

// ---------------------------------------------------------
// TEST D: THEME PREFERENCE PERSISTENCE
// ---------------------------------------------------------
console.log('\n--- TEST D: Theme Preference Persistence ---');
storageService.saveTheme('dark');
assert(storageService.getTheme() === 'dark', 'Dark theme stored and retrieved properly');

storageService.saveTheme('light');
assert(storageService.getTheme() === 'light', 'Light theme stored and retrieved properly');

// ---------------------------------------------------------
// TEST E: EMERGENCY CONTACTS CRUD & PRIMARY SETTING
// ---------------------------------------------------------
console.log('\n--- TEST E: Emergency Contacts Management ---');
const initialContacts = storageService.getEmergencyContacts();
assert(initialContacts.length > 0, 'Default emergency contacts present');

// Add Contact
const newContact = storageService.addEmergencyContact({
  name: 'Dr. Debabrata Goswami',
  relationship: 'Family Physician',
  phone: '+91 94350 99887',
  isPrimary: false,
  isDemo: false
});
assert(newContact.name === 'Dr. Debabrata Goswami', 'Added new emergency contact');

let contacts = storageService.getEmergencyContacts();
assert(contacts.some(c => c.id === newContact.id), 'New contact exists in storage list');

// Edit Contact
storageService.updateEmergencyContact(newContact.id, {
  phone: '+91 94350 11223'
});
contacts = storageService.getEmergencyContacts();
const updated = contacts.find(c => c.id === newContact.id);
assert(updated?.phone === '+91 94350 11223', 'Updated contact phone number saved correctly');

// Set Primary Contact
storageService.setPrimaryContact(newContact.id);
contacts = storageService.getEmergencyContacts();
const primary = contacts.find(c => c.isPrimary);
assert(primary?.id === newContact.id, 'Set new contact as Primary successfully');

// Delete Contact
storageService.deleteEmergencyContact(newContact.id);
contacts = storageService.getEmergencyContacts();
assert(!contacts.some(c => c.id === newContact.id), 'Deleted contact removed from storage');

// ---------------------------------------------------------
// TEST F: EMERGENCY HELPLINE CONFIGURATION
// ---------------------------------------------------------
console.log('\n--- TEST F: Emergency Helpline Configuration ---');
storageService.saveEmergencyHelpline({
  name: 'Regional Senior Emergency Support (Assam 108)',
  phone: '108',
  isConfigured: true,
  isDemo: false
});

let helpline = storageService.getEmergencyHelpline();
assert(helpline.name === 'Regional Senior Emergency Support (Assam 108)', 'Helpline name saved');
assert(helpline.phone === '108', 'Helpline phone saved');
assert(helpline.isConfigured === true, 'Helpline configured status is true');

// Unconfigure Helpline
storageService.saveEmergencyHelpline({
  name: 'Regional Senior Emergency Support (Assam 108)',
  phone: '108',
  isConfigured: false,
  isDemo: false
});
helpline = storageService.getEmergencyHelpline();
assert(helpline.isConfigured === false, 'Helpline disabled/unconfigured successfully');

// ---------------------------------------------------------
// TEST G: MULTILINGUAL NLP INTENT PARSING
// ---------------------------------------------------------
console.log('\n--- TEST G: Multilingual NLP Intent Parsing ---');
const memories = storageService.getMemories();
const routines = storageService.getRoutines();

const enRes = processVoiceQuery('Who is Priya?', 'en', memories, routines, 'Lakshmi');
assert(enRes.text.toLowerCase().includes('priya') || enRes.text.toLowerCase().includes('daughter'), 'English voice query resolves Priya');

const asRes = processVoiceQuery('প্ৰিয়া কোন?', 'as', memories, routines, 'লক্ষ্মী');
assert(asRes.text.includes('প্ৰিয়া') || asRes.text.includes('জীয়াৰী'), 'Assamese voice query resolves Priya');

const hiRes = processVoiceQuery('प्रिया कौन है?', 'hi', memories, routines, 'लक्ष्मी');
assert(hiRes.text.includes('प्रिया') || hiRes.text.includes('बेटी'), 'Hindi voice query resolves Priya');

// Final Clean Reset for fresh application testing
storageService.resetData();
assert(storageService.getGameResults().length === 0, 'Cleaned state reset confirmed for fresh run');

console.log('\n====================================================');
console.log('🎉 ALL PROTOTYPE ENHANCEMENT TESTS PASSED PERFECTLY!');
console.log('====================================================');
