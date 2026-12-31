/** Chapter groups shown on a subject page (chapter ids in display order). Chapters not listed go at the end. */
export interface Group { hi: string; en: string; ids: string[] }
export const GROUPS: Record<string, Group[]> = {
  cg: [
    { hi: 'परिचय और राज्य निर्माण', en: 'Introduction & statehood', ids: ['intro', 'naming', 'statehood'] },
    { hi: 'भूगोल', en: 'Geography', ids: ['geo', 'physio', 'climate', 'rivers', 'water'] },
    { hi: 'वन, कृषि और अर्थव्यवस्था', en: 'Forests, farming & economy', ids: ['forest', 'wild', 'economy', 'agri', 'industry'] },
    { hi: 'इतिहास', en: 'History', ids: ['history', 'ancient', 'medieval', 'freedom', 'modern'] },
    { hi: 'जनजाति, संस्कृति और पर्यटन', en: 'Tribes, culture & tourism', ids: ['tribes', 'tribes2', 'culture', 'dance', 'festivals', 'tourism'] },
    { hi: 'शासन और पंचायत', en: 'Government & panchayat', ids: ['polity', 'govt', 'panchayat', 'panchayat2'] },
    { hi: 'साहित्य, भाषा और व्यक्तित्व', en: 'Literature, language & people', ids: ['persons', 'lit', 'cgbhasha'] },
    { hi: 'परीक्षा शैली के प्रश्न', en: 'Exam-style questions', ids: ['gk-style'] },
  ],
  maths: [
    { hi: 'अंकगणित', en: 'Arithmetic', ids: ['num', 'pct', 'pl', 'si', 'avg', 'ratio', 'work', 'speed'] },
    { hi: 'ज्यामिति और क्षेत्रमिति', en: 'Geometry & mensuration', ids: ['lines', 'triangle', 'polygon', 'circle', 'area', 'volume'] },
  ],
  reason: [
    { hi: 'शाब्दिक तर्क', en: 'Verbal reasoning', ids: ['series', 'analogy', 'coding', 'alpha', 'missing', 'blood', 'direction', 'ranking', 'clock'] },
    { hi: 'तर्क, पहेली और अशाब्दिक', en: 'Logic, puzzles & non-verbal', ids: ['syllogism', 'puzzle', 'nonverbal'] },
  ],
  hindi: [
    { hi: 'व्याकरण', en: 'Grammar', ids: ['varn', 'sandhi', 'samas', 'sangya', 'kriya', 'karak', 'lingvachan', 'upsarg', 'vakya', 'vyakaran'] },
    { hi: 'शब्द ज्ञान', en: 'Vocabulary', ids: ['paryay', 'tatsam', 'vartani', 'muhavare'] },
    { hi: 'काव्य शास्त्र', en: 'Poetics', ids: ['ras', 'chhand', 'alankar'] },
  ],
  eng: [
    { hi: 'Grammar', en: 'Grammar', ids: ['articles', 'noun', 'pronoun', 'adjective', 'adverb', 'verb', 'tense', 'grammar', 'voice', 'narration', 'preposition', 'conjunction'] },
    { hi: 'Vocabulary', en: 'Vocabulary', ids: ['vocab', 'oneword', 'idioms', 'spelling'] },
  ],
  comp: [
    { hi: 'मूल बातें और हार्डवेयर', en: 'Basics & hardware', ids: ['basics', 'history', 'hardware', 'memory', 'numsys'] },
    { hi: 'सॉफ्टवेयर और ऑफिस', en: 'Software & office', ids: ['os', 'software', 'office'] },
    { hi: 'इंटरनेट, नेटवर्क और सुरक्षा', en: 'Internet, networks & security', ids: ['internet', 'network', 'security', 'abbr'] },
  ],
}
