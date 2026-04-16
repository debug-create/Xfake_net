const fakeStrongWords = [
  'kills','killed','dead','dies','bribes','bribed','leaked','leak','exposed','expose',
  'hoax','coverup','cover-up','cover up','false flag','paid protesters','staged','staging',
  'foreign government','documents reveal','secret documents','insider claims','deep state',
  'plandemic','destabilize','suppressed','hidden agenda','they dont want you to know',
  'anonymous sources','bombshell','shocking truth','conspiracy','orchestrated','fabricated'
];
const fakeWeakWords = [
  'allegedly','rumored','sources say','unverified','shocking','horrific','explosive',
  'scandal','fraud','crisis','refuses','banned','outbreak','catastrophic','disturbing',
  'alarming','secretly','suspicious','controversial','claims','insists','warns','fear',
  'panic','threat','danger','corrupt','manipulation','propaganda'
];
const realStrongWords = [
  'fda approves','who confirms','study finds','research shows','peer-reviewed',
  'peer reviewed','officially confirmed','parliament','authorized','commission confirms',
  'university researchers','scientists confirm','clinical trials','published in',
  'according to officials','government announces','signed into law','elected'
];
const realWeakWords = [
  'announced','released','confirmed','approved','signed','awarded','launched',
  'partnership','agreement','researchers','scientists','report','officials',
  'agency','department','minister','committee','foundation','institute',
  'hospital','police confirm','investigation finds','data shows','statistics'
];

export const generateTokenWeights = (text) => {
  if (!text) return [];
  const words = text.split(/(\s+)/);

  return words.map((w) => {
    if (w.trim() === '') return { token: w, weight: 0, direction: 'neutral' };
    
    const token = w.toLowerCase();
    
    if (fakeStrongWords.some(phrase => phrase.includes(token))) {
      return { token: w, weight: 0.92, direction: 'fake' };
    }
    if (fakeWeakWords.some(phrase => phrase.includes(token))) {
      return { token: w, weight: 0.60, direction: 'fake' };
    }
    if (realStrongWords.some(phrase => phrase.includes(token))) {
      return { token: w, weight: 0.92, direction: 'real' };
    }
    if (realWeakWords.some(phrase => phrase.includes(token))) {
      return { token: w, weight: 0.60, direction: 'real' };
    }
    
    // No match
    return { token: w, weight: 0.15, direction: 'neutral' };
  });
};
