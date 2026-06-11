// Offline-bundled small collections for hadith, duas, and adhkar.

export type Hadith = {
  id: string;
  collection: string;
  number: string;
  narrator?: string;
  text: string;
  topic: string;
};

export const HADITHS: Hadith[] = [
  { id: "h1", collection: "Sahih al-Bukhari", number: "1", narrator: "Umar ibn al-Khattab", text: "Actions are but by intention, and every person shall have only what they intended.", topic: "Intention" },
  { id: "h2", collection: "Sahih Muslim", number: "8", narrator: "Umar ibn al-Khattab", text: "Islam is built upon five: testifying that there is no god but Allah and that Muhammad is His Messenger, establishing prayer, paying zakat, fasting Ramadan, and pilgrimage to the House for whoever is able.", topic: "Pillars" },
  { id: "h3", collection: "Sahih al-Bukhari", number: "13", narrator: "Anas ibn Malik", text: "None of you truly believes until he loves for his brother what he loves for himself.", topic: "Brotherhood" },
  { id: "h4", collection: "Sunan Ibn Majah", number: "224", narrator: "Anas ibn Malik", text: "Seeking knowledge is an obligation upon every Muslim.", topic: "Knowledge" },
  { id: "h5", collection: "Sahih al-Bukhari", number: "6502", narrator: "Abu Hurairah", text: "Allah says: Whoever shows enmity to a friend of Mine, I declare war against him. My servant draws not near to Me with anything more loved by Me than the duties I have imposed upon him.", topic: "Worship" },
  { id: "h6", collection: "Sahih Muslim", number: "2699", narrator: "Abu Hurairah", text: "Whoever relieves a believer's distress in this world, Allah will relieve his distress on the Day of Judgement.", topic: "Mercy" },
  { id: "h7", collection: "Sahih al-Bukhari", number: "6018", narrator: "Abu Hurairah", text: "Whoever believes in Allah and the Last Day, let him speak good or remain silent.", topic: "Speech" },
  { id: "h8", collection: "Sahih Muslim", number: "2664", narrator: "Abu Hurairah", text: "The strong believer is more beloved to Allah than the weak believer, though there is good in both.", topic: "Character" },
  { id: "h9", collection: "Jami at-Tirmidhi", number: "2517", narrator: "Hasan ibn Ali", text: "Leave that which makes you doubt for that which does not make you doubt.", topic: "Wara'" },
  { id: "h10", collection: "Sahih al-Bukhari", number: "5027", narrator: "Uthman ibn Affan", text: "The best of you are those who learn the Quran and teach it.", topic: "Quran" },
];

export type Dua = {
  id: string;
  title: string;
  arabic: string;
  transliteration: string;
  english: string;
  reference: string;
};

export const DUAS: Dua[] = [
  { id: "d1", title: "Before eating", arabic: "بِسْمِ اللَّهِ", transliteration: "Bismillah", english: "In the name of Allah.", reference: "Abu Dawud" },
  { id: "d2", title: "After eating", arabic: "الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَذَا وَرَزَقَنِيهِ", transliteration: "Alhamdu lillahi alladhi at'amani hadha wa razaqanihi", english: "Praise be to Allah who fed me this and provided it.", reference: "Abu Dawud 4023" },
  { id: "d3", title: "Entering the home", arabic: "بِسْمِ اللَّهِ وَلَجْنَا، وَبِسْمِ اللَّهِ خَرَجْنَا، وَعَلَى رَبِّنَا تَوَكَّلْنَا", transliteration: "Bismillahi walajna, wa bismillahi kharajna, wa 'ala rabbina tawakkalna", english: "In the name of Allah we enter, and in His name we leave, and upon our Lord we rely.", reference: "Abu Dawud" },
  { id: "d4", title: "Before sleeping", arabic: "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا", transliteration: "Bismika Allahumma amutu wa ahya", english: "In Your name, O Allah, I die and I live.", reference: "Bukhari 6312" },
  { id: "d5", title: "Upon waking", arabic: "الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ", transliteration: "Alhamdu lillahi alladhi ahyana ba'da ma amatana wa ilayhi an-nushur", english: "Praise be to Allah who gave us life after death, and to Him is the resurrection.", reference: "Bukhari 6312" },
  { id: "d6", title: "Seeking forgiveness", arabic: "أَسْتَغْفِرُ اللَّهَ الَّذِي لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ وَأَتُوبُ إِلَيْهِ", transliteration: "Astaghfirullaha alladhi la ilaha illa huwa al-Hayyul-Qayyum wa atubu ilayhi", english: "I seek forgiveness from Allah, besides whom there is no deity, the Living, the Sustaining, and I repent to Him.", reference: "Abu Dawud 1517" },
  { id: "d7", title: "Anxiety and grief", arabic: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ", transliteration: "Allahumma inni a'udhu bika min al-hammi wal-hazan", english: "O Allah, I seek refuge in You from anxiety and grief.", reference: "Bukhari 6369" },
  { id: "d8", title: "Travel", arabic: "سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ", transliteration: "Subhana alladhi sakhkhara lana hadha wa ma kunna lahu muqrinin", english: "Glory be to the One who has subjected this to us, and we could never have it (by our efforts).", reference: "Muslim 1342" },
  { id: "d9", title: "Increase in knowledge", arabic: "رَبِّ زِدْنِي عِلْمًا", transliteration: "Rabbi zidni 'ilma", english: "My Lord, increase me in knowledge.", reference: "Quran 20:114" },
  { id: "d10", title: "Goodness in both worlds", arabic: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ", transliteration: "Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina 'adhab an-nar", english: "Our Lord, give us good in this world and good in the Hereafter, and protect us from the punishment of the Fire.", reference: "Quran 2:201" },
];

export type Adhkar = {
  id: string;
  type: "morning" | "evening";
  title: string;
  arabic: string;
  english: string;
  count: number;
  reference: string;
};

export const ADHKAR: Adhkar[] = [
  { id: "m1", type: "morning", title: "Ayat al-Kursi", arabic: "اللَّهُ لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ...", english: "Whoever recites this in the morning is protected until evening.", count: 1, reference: "Quran 2:255" },
  { id: "m2", type: "morning", title: "Surahs Ikhlas, Falaq, Nas", arabic: "قُلْ هُوَ اللَّهُ أَحَدٌ ... قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ... قُلْ أَعُوذُ بِرَبِّ النَّاسِ", english: "Recite each three times for protection.", count: 3, reference: "Abu Dawud 5082" },
  { id: "m3", type: "morning", title: "Sayyid al-Istighfar", arabic: "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ...", english: "The master of seeking forgiveness.", count: 1, reference: "Bukhari 6306" },
  { id: "m4", type: "morning", title: "SubhanAllahi wa bihamdihi", arabic: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ", english: "Glory to Allah and praise to Him.", count: 100, reference: "Muslim 2692" },
  { id: "e1", type: "evening", title: "Ayat al-Kursi", arabic: "اللَّهُ لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ...", english: "Protection until morning.", count: 1, reference: "Quran 2:255" },
  { id: "e2", type: "evening", title: "Surahs Ikhlas, Falaq, Nas", arabic: "قُلْ هُوَ اللَّهُ أَحَدٌ ...", english: "Recite each three times for protection.", count: 3, reference: "Abu Dawud 5082" },
  { id: "e3", type: "evening", title: "A'udhu bi kalimatillah", arabic: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ", english: "I seek refuge in the perfect words of Allah from the evil of what He created.", count: 3, reference: "Muslim 2708" },
  { id: "e4", type: "evening", title: "La ilaha illa Allah wahdahu", arabic: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ", english: "There is no god but Allah, alone, without partner...", count: 10, reference: "An-Nasa'i" },
];

export type AppOption = { id: string; label: string; icon: string };
export const DISTRACTING_APPS: AppOption[] = [
  { id: "tiktok", label: "TikTok", icon: "🎵" },
  { id: "instagram", label: "Instagram", icon: "📷" },
  { id: "facebook", label: "Facebook", icon: "📘" },
  { id: "youtube", label: "YouTube", icon: "▶️" },
  { id: "x", label: "X (Twitter)", icon: "𝕏" },
  { id: "snapchat", label: "Snapchat", icon: "👻" },
  { id: "reddit", label: "Reddit", icon: "🤖" },
  { id: "netflix", label: "Netflix", icon: "🎬" },
];
