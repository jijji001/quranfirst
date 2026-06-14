// Emergency Iman Mode — curated authentic content per emotional situation.

export type Situation = {
  id: string;
  label: string;
  emoji: string;
  verses: { ref: string; arabic?: string; english: string }[];
  duas: { arabic: string; transliteration: string; english: string; reference: string }[];
  hadith: { text: string; reference: string }[];
  dhikr: { arabic: string; english: string; count?: number }[];
  reminder: string;
};

export const SITUATIONS: Situation[] = [
  {
    id: "anxious",
    label: "I feel anxious",
    emoji: "🌙",
    verses: [
      { ref: "Quran 13:28", english: "Those who believe and whose hearts find rest in the remembrance of Allah. Truly, in the remembrance of Allah do hearts find rest." },
      { ref: "Quran 65:3", english: "And whoever relies upon Allah — then He is sufficient for him. Indeed, Allah will accomplish His purpose." },
    ],
    duas: [
      { arabic: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ", transliteration: "Allahumma inni a'udhu bika min al-hammi wal-hazan", english: "O Allah, I seek refuge in You from anxiety and grief.", reference: "Bukhari 6369" },
    ],
    hadith: [
      { text: "Wondrous is the affair of the believer — if good befalls him he is grateful, and if harm touches him he is patient, and that is good for him.", reference: "Sahih Muslim 2999" },
    ],
    dhikr: [
      { arabic: "حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ", english: "Allah is sufficient for us, and He is the best Disposer of affairs.", count: 7 },
    ],
    reminder: "Allah does not burden a soul beyond its capacity. Breathe. He is closer to you than your jugular vein.",
  },
  {
    id: "stressed",
    label: "I feel stressed",
    emoji: "🍃",
    verses: [
      { ref: "Quran 94:5-6", english: "So verily, with hardship comes ease. Verily, with hardship comes ease." },
      { ref: "Quran 2:286", english: "Allah does not burden a soul beyond that it can bear." },
    ],
    duas: [
      { arabic: "لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ", transliteration: "La ilaha illa anta subhanaka inni kuntu min az-zalimin", english: "There is no god but You. Glory be to You. Indeed I was among the wrongdoers.", reference: "Quran 21:87" },
    ],
    hadith: [
      { text: "How wonderful is the affair of the believer; everything decreed for him is good.", reference: "Sahih Muslim 2999" },
    ],
    dhikr: [{ arabic: "لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ", english: "There is no power nor strength except with Allah.", count: 10 }],
    reminder: "After every hardship is ease — promised twice in one verse. Allah keeps His promises.",
  },
  {
    id: "sad",
    label: "I feel sad",
    emoji: "💧",
    verses: [
      { ref: "Quran 9:40", english: "Do not grieve; indeed Allah is with us." },
      { ref: "Quran 39:53", english: "Do not despair of the mercy of Allah. Indeed, Allah forgives all sins." },
    ],
    duas: [
      { arabic: "اللَّهُمَّ رَحْمَتَكَ أَرْجُو فَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ", transliteration: "Allahumma rahmataka arju fala takilni ila nafsi tarfata 'ayn", english: "O Allah, I hope for Your mercy, so do not leave me to myself for the blink of an eye.", reference: "Abu Dawud 5090" },
    ],
    hadith: [
      { text: "No fatigue, illness, sorrow, sadness, hurt, or distress befalls a Muslim — even a thorn that pricks him — except that Allah expiates his sins by it.", reference: "Sahih al-Bukhari 5641" },
    ],
    dhikr: [{ arabic: "يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ", english: "O Ever-Living, O Sustainer, by Your mercy I seek aid.", count: 3 }],
    reminder: "Tears in the night reach Allah before they touch your cheeks. He is As-Sabur — never rushing, always hearing.",
  },
  {
    id: "angry",
    label: "I am angry",
    emoji: "🌬️",
    verses: [
      { ref: "Quran 3:134", english: "Those who restrain anger and pardon people — Allah loves the doers of good." },
    ],
    duas: [
      { arabic: "أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ", transliteration: "A'udhu billahi min ash-shaytanir-rajim", english: "I seek refuge in Allah from the accursed Shaytan.", reference: "Bukhari 3282" },
    ],
    hadith: [
      { text: "The strong man is not the one who can wrestle others; the strong is the one who controls himself when angry.", reference: "Sahih al-Bukhari 6114" },
    ],
    dhikr: [{ arabic: "أَعُوذُ بِاللَّهِ", english: "I seek refuge in Allah.", count: 3 }],
    reminder: "If standing, sit. If sitting, lie down. Make wudu. Anger is a coal from Shaytan — water cools it.",
  },
  {
    id: "afraid",
    label: "I am afraid",
    emoji: "🛡️",
    verses: [
      { ref: "Quran 3:173", english: "Sufficient for us is Allah, and He is the best Disposer of affairs." },
      { ref: "Quran 2:255", english: "Allah — there is no deity except Him, the Ever-Living, the Sustainer of existence." },
    ],
    duas: [
      { arabic: "حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ", transliteration: "Hasbiyallahu la ilaha illa huwa 'alayhi tawakkaltu wa huwa rabbul 'arshil 'azim", english: "Allah is sufficient for me; there is no god but Him. Upon Him I rely, and He is the Lord of the Mighty Throne.", reference: "Abu Dawud 5081" },
    ],
    hadith: [
      { text: "Whoever recites Ayat al-Kursi after every prayer, nothing keeps him from Paradise except death.", reference: "Nasa'i 9928" },
    ],
    dhikr: [{ arabic: "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ", english: "In the name of Allah, with whose name nothing in the earth or heavens can harm.", count: 3 }],
    reminder: "Fear is from Shaytan. Trust is from Allah. Whoever places trust in Him — He is enough.",
  },
  {
    id: "sick",
    label: "I am sick",
    emoji: "🤲",
    verses: [
      { ref: "Quran 26:80", english: "And when I am ill, it is He who cures me." },
    ],
    duas: [
      { arabic: "اللَّهُمَّ رَبَّ النَّاسِ، أَذْهِبِ الْبَأْسَ، اشْفِ أَنْتَ الشَّافِي", transliteration: "Allahumma rabban-nas, adhhibil-ba's, ishfi antash-Shafi", english: "O Allah, Lord of the people, remove the harm and cure — You are the Healer.", reference: "Bukhari 5742" },
    ],
    hadith: [
      { text: "No Muslim is afflicted with harm because of sickness or otherwise but Allah will remove his sins as a tree sheds its leaves.", reference: "Sahih al-Bukhari 5660" },
    ],
    dhikr: [{ arabic: "لَا إِلَهَ إِلَّا اللَّهُ", english: "There is no god but Allah.", count: 33 }],
    reminder: "Illness is a purifier and a raiser of ranks. Be patient — Allah is recording every breath.",
  },
  {
    id: "temptation",
    label: "I am struggling with temptation",
    emoji: "⚔️",
    verses: [
      { ref: "Quran 12:53", english: "Indeed, the soul is a persistent enjoiner of evil, except those upon which my Lord has mercy." },
      { ref: "Quran 29:69", english: "Those who strive for Us — We will surely guide them to Our ways." },
    ],
    duas: [
      { arabic: "يَا مُقَلِّبَ الْقُلُوبِ ثَبِّتْ قَلْبِي عَلَى دِينِكَ", transliteration: "Ya muqallibal-qulub thabbit qalbi 'ala dinik", english: "O Turner of hearts, keep my heart firm upon Your religion.", reference: "Tirmidhi 2140" },
    ],
    hadith: [
      { text: "Whoever leaves something for the sake of Allah, Allah will replace it with something better.", reference: "Musnad Ahmad 23074" },
    ],
    dhikr: [{ arabic: "أَسْتَغْفِرُ اللَّهَ", english: "I seek forgiveness from Allah.", count: 100 }],
    reminder: "Flee. Make wudu. Read Quran. Every step away from sin is a step Allah counts. He sees what no one else sees.",
  },
  {
    id: "patience",
    label: "I need patience",
    emoji: "⏳",
    verses: [
      { ref: "Quran 2:153", english: "O you who believe, seek help through patience and prayer. Indeed, Allah is with the patient." },
      { ref: "Quran 39:10", english: "Indeed, the patient will be given their reward without account." },
    ],
    duas: [
      { arabic: "رَبَّنَا أَفْرِغْ عَلَيْنَا صَبْرًا وَثَبِّتْ أَقْدَامَنَا", transliteration: "Rabbana afrigh 'alayna sabran wa thabbit aqdamana", english: "Our Lord, pour upon us patience and plant firmly our feet.", reference: "Quran 2:250" },
    ],
    hadith: [{ text: "No one is given a gift better and more comprehensive than patience.", reference: "Sahih al-Bukhari 1469" }],
    dhikr: [{ arabic: "إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ", english: "Indeed we belong to Allah and to Him we return.", count: 7 }],
    reminder: "Patience is at the first strike. Hold on — Allah's help is near.",
  },
  {
    id: "motivation",
    label: "I need motivation to worship",
    emoji: "🌟",
    verses: [
      { ref: "Quran 51:56", english: "I did not create the jinn and humans except to worship Me." },
      { ref: "Quran 20:14", english: "Establish prayer for My remembrance." },
    ],
    duas: [
      { arabic: "اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ", transliteration: "Allahumma a'inni 'ala dhikrika wa shukrika wa husni 'ibadatik", english: "O Allah, help me to remember You, thank You, and worship You well.", reference: "Abu Dawud 1522" },
    ],
    hadith: [{ text: "The most beloved deeds to Allah are those done consistently, even if small.", reference: "Sahih al-Bukhari 6464" }],
    dhikr: [{ arabic: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ", english: "Glory be to Allah and praise be to Him.", count: 100 }],
    reminder: "Start small. One sincere rak'ah. One ayah. Allah loves the steady drop more than the flood.",
  },
  {
    id: "concentrate",
    label: "I cannot concentrate",
    emoji: "🧭",
    verses: [{ ref: "Quran 23:1-2", english: "Successful indeed are the believers — those who humble themselves in their prayer." }],
    duas: [
      { arabic: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ عِلْمٍ لَا يَنْفَعُ وَقَلْبٍ لَا يَخْشَعُ", transliteration: "Allahumma inni a'udhu bika min 'ilmin la yanfa' wa qalbin la yakhsha'", english: "O Allah, I seek refuge in You from knowledge that does not benefit and a heart that does not fear You.", reference: "Muslim 2722" },
    ],
    hadith: [{ text: "Worship Allah as though you see Him; for if you do not see Him, He sees you.", reference: "Sahih Muslim 8" }],
    dhikr: [{ arabic: "سُبْحَانَ اللَّهِ", english: "Glory be to Allah.", count: 33 }],
    reminder: "Slow down. Breathe. Recite one ayah and reflect. Quality over quantity in worship.",
  },
  {
    id: "help",
    label: "I need Allah's help",
    emoji: "🤲",
    verses: [
      { ref: "Quran 2:186", english: "When My servants ask you concerning Me — indeed I am near. I respond to the call of the caller when he calls upon Me." },
      { ref: "Quran 40:60", english: "Call upon Me; I will respond to you." },
    ],
    duas: [
      { arabic: "اللَّهُمَّ لَا سَهْلَ إِلَّا مَا جَعَلْتَهُ سَهْلًا", transliteration: "Allahumma la sahla illa ma ja'altahu sahla", english: "O Allah, nothing is easy except what You make easy.", reference: "Ibn Hibban 2427" },
    ],
    hadith: [{ text: "Your Lord is shy and generous — when His servant raises his hands to Him, He is shy to return them empty.", reference: "Abu Dawud 1488" }],
    dhikr: [{ arabic: "يَا اللَّهُ", english: "O Allah.", count: 100 }],
    reminder: "Raise your hands. Whisper your need. He has been waiting for you to call.",
  },
];
