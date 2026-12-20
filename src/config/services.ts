export type BenefitItem = {
  icon: string;
  label: string;
};

export type PujaPackage = {
  label:  string;
  amount: number; // in pence (GBP smallest unit)
};

export type PujaService = {
  id: number;
  slug: string;
  eyebrow: string;
  title: string;
  deity: string;
  description: string;
  benefits: string[];
  benefitChips: BenefitItem[];
  whenToPerform: string;
  ceremonyInvolves: string;
  pujasamagri: string;
  mantras: string;
  image: string;
  amount: number;           // default / single price in pence
  packages?: PujaPackage[]; // optional — only for pujas with multiple options
};

export const PUJA_SERVICES: PujaService[] = [

  // ─── 1. GANESH PUJA ───────────────────────────────────────────
  {
    id: 1,
    slug: "ganesh-puja",
    eyebrow: "For New Beginnings & Career Growth",
    title: "Ganesh Puja",
    deity: "Lord Ganesha",
    description:
      "According to the Ganesha Purana, Sage Vyasa could not begin his great work until he first sought Lord Ganesha's blessings — establishing the sacred tradition of invoking Ganpati before every auspicious endeavour. Devotees seek his grace for wisdom, obstacle removal, career advancement, and success in new ventures. Book this puja to invite Ganesh's divine guidance into your professional and personal milestones.",
    benefits: [
      "Removes obstacles and delays on the path to success",
      "Invokes wisdom, clarity, and auspicious beginnings in all endeavours",
      "Seeks divine guidance for career growth and professional advancement",
      "Prayers for recognition, promotion, and taking on greater responsibilities",
      "Creates a spiritually charged environment of peace and positivity",
    ],
    benefitChips: [
      { icon: "RiShieldLine",       label: "Removes Obstacles" },
      { icon: "RiMentalHealthLine", label: "Brings Wisdom"     },
      { icon: "RiSunLine",          label: "New Beginnings"    },
    ],
    whenToPerform:
      "New business launch, housewarming, career transition, Ganesh Chaturthi, weddings, birthdays, and all auspicious occasions",
    ceremonyInvolves:
      "Sankalp, Ganesh invocation, Shodashopachara worship, Kalash puja, offerings of Durva and Modak, Ganapati Atharvashirsha recitation, Aarti, and Prasad distribution.",
    pujasamagri:
      "Durva grass, Modak, red flowers, Kumkum, turmeric, rice, incense, Diya, fruits, water, and customary puja items.",
    mantras:
      "Om Gam Ganapataye Namah — Ganapati Atharvashirsha recitation included.",
    image: "/vedic_puja/ganesh_puja.webp",
    amount: 5100,
  },

  // ─── 2. RUDRABHISHEK PUJA ─────────────────────────────────────
  {
    id: 2,
    slug: "rudra-abhishek",
    eyebrow: "For Purification, Peace & Divine Grace",
    title: "Rudrabhishek Puja",
    deity: "Lord Shiva",
    description:
      "Rudrabhishek is one of the most sacred Shiva rituals described in the ancient Vedic scriptures. Sacred substances — milk, honey, curd, ghee, sugar, water, and Bilva leaves — are offered to the Shiva Lingam while powerful Vedic mantras are chanted. This profound ceremony of surrender, purification, and divine grace invites Lord Shiva's blessings to dissolve negativity, restore inner balance, and bestow protection, mental peace, and lasting wellbeing.",
    benefits: [
      "Purifies the home environment and elevates spiritual energy",
      "Increases positivity and removes negative influences",
      "Brings emotional balance, mental peace, and stress relief",
      "Strengthens spiritual energy and deepens devotional faith",
      "Invites divine blessings for health, family harmony, and growth",
    ],
    benefitChips: [
      { icon: "RiDropLine",        label: "Purification"      },
      { icon: "RiShieldCheckLine", label: "Divine Protection" },
      { icon: "RiHeartLine",       label: "Inner Peace"       },
    ],
    whenToPerform:
      "Shravan Mondays, Maha Shivratri, Pradosh Vrat, health challenges, difficult life transitions, and personal spiritual observances",
    ceremonyInvolves:
      "Sankalp, ceremonial Abhishek of Shiva Lingam with Panchamrit and sacred substances, Sri Rudram (Namakam-Chamakam) recitation, Bilva Puja, Aarti, and Prasad.",
    pujasamagri:
      "Milk, curd, honey, ghee, sugar, Bilva leaves, white flowers, sandalwood paste, holy water, incense, Diya, and fruits.",
    mantras:
      "Sri Rudram (Namakam-Chamakam) and Maha Mrityunjay Mantra — recited with prescribed counts.",
    image: "/vedic_puja/rudra_abhishek.webp",
    amount: 7500,
  },

  // ─── 3. SATYANARAYAN VRAT KATHA ───────────────────────────────
  {
    id: 3,
    slug: "satyanarayan-katha",
    eyebrow: "For Family Wellbeing, Health & Harmony",
    title: "Satyanarayan Vrat Katha",
    deity: "Lord Vishnu — Satyanarayan Swaroop",
    description:
      "Described in the Skanda Purana as the simplest and most effective path to overcoming sorrow and fulfilling heartfelt desires, the Satyanarayan Vrat Katha is a timeless Vishnu ceremony. This sacred puja is especially potent on Rama Ekadashi for removing physical and mental obstacles, inviting healing energy for your loved ones, creating divine protection for the household, and praying for the long life and vitality of every family member.",
    benefits: [
      "Removes physical and mental obstacles, inviting healing energy",
      "Prays for long life, vitality, and wellness for every family member",
      "Brings calm, balance, and harmony to the household",
      "Strengthens family bonds and resolves misunderstandings",
      "Creates a divine protective shield against negative influences",
    ],
    benefitChips: [
      { icon: "RiGroupLine",  label: "Family Harmony"    },
      { icon: "RiHeartLine",  label: "Divine Grace"      },
      { icon: "RiShieldLine", label: "Family Protection" },
    ],
    whenToPerform:
      "Auspicious dates, Purnima, Rama Ekadashi, housewarming, post-achievement celebrations, and important family milestones",
    ceremonyInvolves:
      "Sankalp, Ganesh and Kalash Puja, Satyanarayan Shodashopachara worship, sacred Katha recitation, Aarti, and Sheera Prasad distribution.",
    pujasamagri:
      "Panchamrit, Tulsi leaves, lotus flowers, sweets, wheat/rava for Sheera Prasad, incense, Diya, fruits, and customary materials.",
    mantras:
      "Vishnu Sahasranama, Satyanarayan mantras, and devotional prayers as per family tradition.",
    image: "/vedic_puja/Satyanarayan_Vrat_Katha.webp",
    amount: 5100,
  },

  // ─── 4. MAHA MRITYUNJAYA JAAP ─────────────────────────────────
  {
    id: 4,
    slug: "maha-mrityunjaya-jaap",
    eyebrow: "For Health, Protection & Spiritual Strength",
    title: "Maha Mrityunjay Jaap Puja",
    deity: "Lord Shiva — Tryambakeshwara",
    description:
      "The Maha Mrityunjay Mantra is revered as one of the most potent and life-affirming mantras in the Vedic tradition. Dedicated to Lord Shiva in his Tryambakeshwara form, this mantra jaap puja is traditionally sought for protection from illness, courage during adversity, and the spiritual strength to transcend fear and uncertainty. It is a deeply personal act of surrender, faith, and prayer for the wellbeing of self and family.",
    benefits: [
      "Traditionally associated with healing, recovery, and protection from illness",
      "Cultivates courage, calmness, and spiritual resilience in difficult times",
      "Supports emotional recovery, reduces fear, and restores mental peace",
      "Deepens devotional practice and strengthens faith in Lord Shiva",
      "Performed for personal or family wellbeing during challenging life phases",
    ],
    benefitChips: [
      { icon: "RiHeartPulseLine", label: "Better Health"     },
      { icon: "RiShieldLine",     label: "Divine Protection" },
      { icon: "RiLeafLine",       label: "Spiritual Peace"   },
    ],
    whenToPerform:
      "Health challenges, illness recovery, fearful or uncertain phases, before surgeries, and personal spiritual observances",
    ceremonyInvolves:
      "Sankalp, Shiva invocation, prescribed Maha Mrityunjay Mantra Jaap, Shiva Abhishek where included, Aarti, and Prasad.",
    pujasamagri:
      "Shiva puja items, Bilva leaves, milk, water, incense, Diya, white flowers, and fruits.",
    mantras:
      "Om Tryambakam Yajamahe Sugandhim Pushtivardhanam — recited with the chosen Jaap count.",
    image: "/vedic_puja/Maha_Mrityunjaya_Jaap_Puja.webp",
    amount: 15000,
    packages: [
      { label: "33,000 Mantra Japa",  amount: 15000 },
      { label: "125,000 Mantra Japa", amount: 35000 },
    ],
  },

  // ─── 5. MANGLIK DOSH NIVARAN ──────────────────────────────────
  {
    id: 5,
    slug: "manglik-dosh-nivaran",
    eyebrow: "For Relationship Harmony & Marital Wellbeing",
    title: "Manglik Dosh Nivaran Puja",
    deity: "Mangal Graha & Lord Shiva",
    description:
      "According to Vedic astrology, Manglik Dosh is formed when Mars occupies the 1st, 4th, 7th, 8th, or 12th house of the birth chart during Kundali matching. Mars is an intensely energetic planet, and its placement in these houses can create a significant energetic imbalance. This puja is performed to seek planetary harmony, auspiciousness in relationships, and divine blessings for a happy and stable married life.",
    benefits: [
      "Seeks planetary balance and auspiciousness in relationships and marriage",
      "Traditionally performed before marriage when Manglik Dosh is identified",
      "Prayers for stability, courage, and balanced energy in partnerships",
      "Recommended following assessment by a skilled Vedic astrologer",
      "Invokes Mars and Lord Shiva's blessings for marital happiness",
    ],
    benefitChips: [
      { icon: "RiHeartLine",       label: "Relationship Harmony"  },
      { icon: "RiStarLine",        label: "Marital Auspiciousness" },
      { icon: "RiShieldCheckLine", label: "Balanced Energy"        },
    ],
    whenToPerform:
      "Before marriage when Manglik Dosh is identified in horoscope, on auspicious dates recommended by a Vedic astrologer",
    ceremonyInvolves:
      "Sankalp, Ganesh worship, Mangal Graha mantra recitation, Kalash Puja, deity worship, Havan where included, Aarti, and Prasad.",
    pujasamagri:
      "Red flowers, red cloth, Kumkum, grains, fruits, sweets, ghee, and Havan Samagri.",
    mantras:
      "Mangal/Angaraka mantras and Shiva prayers as prescribed by the conducting priest.",
    image: "/vedic_puja/Manglik_Dosh_Nivaran_Puja.webp",
    amount: 15000,
  },

  // ─── 6. KAAL SARP DOSH SHANTI ─────────────────────────────────
  {
    id: 6,
    slug: "kaal-sarp-dosh-nivaran",
    eyebrow: "For Clarity, Fearlessness & Life Balance",
    title: "Kaal Sarp Dosh Shanti Puja",
    deity: "Lord Shiva & Naga Devatas",
    description:
      "According to Vedic astrological beliefs, Kaal Sarp Dosh is formed when all seven major planets are positioned between Rahu and Ketu in the birth chart. It is traditionally associated with recurring challenges, delays, restlessness, and uncertainty. Lord Shiva is worshipped for this Shanti due to his divine association with transformation, inner strength, and liberation from fear — offering devotees a meaningful path toward peace, clarity, and greater balance.",
    benefits: [
      "Seeks balance from the effects associated with Rahu-Ketu and Kaal Sarp Dosh",
      "Helps manage fear, confusion, and mental stress with a calmer mind",
      "Mantra Jaap and Havan associated with prayers for positivity and fresh direction",
      "Seeks clarity and confidence to make life decisions with greater strength",
      "Lord Shiva's blessings for fearlessness and inner transformation",
    ],
    benefitChips: [
      { icon: "RiMoonLine",   label: "Mental Clarity"  },
      { icon: "RiShieldLine", label: "Fearlessness"    },
      { icon: "RiLeafLine",   label: "Life Positivity" },
    ],
    whenToPerform:
      "After astrologer identifies Kaal Sarp Dosh in the birth chart, ideally performed at a Shiva temple on an auspicious muhurat",
    ceremonyInvolves:
      "Sankalp, Ganesh Puja, Shiva and Naga Devata worship, prescribed mantra Jaap, Homa/Havan, Aarti, and Prasad.",
    pujasamagri:
      "Flowers, milk and water for Abhishek, fruits, sweets, sesame, grains, incense, Diya, and Havan materials.",
    mantras:
      "Shiva, Rahu-Ketu, and Naga mantras as prescribed by the conducting priest.",
    image: "/vedic_puja/Kaal_Sarp_Dosh_Nivaran_Puja.webp",
    amount: 20100,
  },

  // ─── 7. BAGLAMUKHI PUJA ───────────────────────────────────────
  {
    id: 7,
    slug: "baglamukhi-mata-puja",
    eyebrow: "For Protection, Stability & Inner Strength",
    title: "Baglamukhi Mata Puja",
    deity: "Maa Bagalamukhi — The Eighth Mahavidya",
    description:
      "Among the Ten Mahavidyas, Maa Bagalamukhi is associated with the power of Stambhan — traditionally understood as the ability to restrain harmful activities and opposing forces. Devotees seek her blessings for the strength to face adverse circumstances with composure, protection from unjust opposition, clarity in critical decision-making, and mental stability during life's most challenging phases.",
    benefits: [
      "Protection & rivalry control: Traditionally used to silence opposition and protect against jealousy, evil eye, black magic, and negative influences",
      "Legal & dispute resolution: Traditionally used to seek favorable outcomes in court cases, tax investigations, financial disputes, and false accusations",
      "Mental stability and patience during periods of deep uncertainty",
      "Clarity of thought and wise decision-making when multiple challenges arise",
      "Strengthens resolve and spiritual courage through focused mantra practice",
    ],
    benefitChips: [
      { icon: "RiShieldCheckLine", label: "Protection"       },
      { icon: "RiMentalHealthLine",label: "Mental Stability" },
      { icon: "RiFireLine",        label: "Inner Strength"   },
    ],
    whenToPerform:
      "During persistent opposition, legal adversity, unexpected obstacles, or when inner strength and clarity are urgently needed — performed as advised by a qualified priest",
    ceremonyInvolves:
      "Sankalp, Maa Bagalamukhi invocation, Yantra Puja, prescribed mantra Jaap, yellow flower and turmeric offerings, Havan where included, Aarti, and Prasad.",
    pujasamagri:
      "Yellow flowers, yellow cloth, turmeric, sweets, fruits, incense, Diya, and prescribed ritual materials.",
    mantras:
      "Baglamukhi Beej mantra and related prayers — selected and taught as per the priest's tradition.",
    image: "/vedic_puja/Baglamukhi_Mata_Puja.webp",
    amount: 15000,
  },

  // ─── 8. NAVGRAH SHANTI PUJA ───────────────────────────────────
  {
    id: 8,
    slug: "navgrah-shanti-puja",
    eyebrow: "For Planetary Harmony & Removal of Doshas",
    title: "Navgrah Shanti Puja",
    deity: "The Nine Grahas — Navagraha Devatas",
    description:
      "According to Vedic astrology, favorable planetary alignments bring peace, success, and prosperity — while unfavorable configurations can manifest as career setbacks, financial struggles, mental stress, illness, and persistent delays. Conditions such as Saade Saati, Kuja Dosha, and Rahu-Ketu Dosha intensify life's hardships. The Navgrah Shanti Homa, prescribed in the scriptures, pacifies these planetary afflictions across all zodiac signs — restoring balance, resolving disputes, removing obstacles, and enabling a person to move forward with peace and stability.",
    benefits: [
      "Pacifies planetary doshas including Saade Saati, Kuja Dosha, and Rahu-Ketu",
      "Calms Lord Shani's influence — invites justice, prosperity, and success",
      "Relieves mental stress, resolves family disputes, and removes life obstacles",
      "Reduces negative planetary influences on career, finance, and relationships",
      "Promotes mental peace, emotional stability, and overall wellbeing",
    ],
    benefitChips: [
      { icon: "RiMoonLine",  label: "Planetary Harmony" },
      { icon: "RiSunLine",   label: "Life Stability"    },
      { icon: "RiStarLine",  label: "Remove Doshas"     },
    ],
    whenToPerform:
      "Following horoscope assessment identifying planetary doshas, during Saade Saati, at major life transitions, and on auspicious dates selected by a Vedic astrologer",
    ceremonyInvolves:
      "Sankalp, Ganesh Puja, Kalash installation, individual Navagraha worship with graha-specific offerings, prescribed mantra Jaap, Havan, Aarti, and Prasad.",
    pujasamagri:
      "Nine graha-specific offerings, colored flowers, grains, fruits, cloth, incense, Diya, ghee, and Havan materials.",
    mantras:
      "Individual Navagraha mantras — Surya, Chandra, Mangal, Budha, Brihaspati, Shukra, Shani, Rahu, and Ketu beej mantras.",
    image: "/vedic_puja/Navgrah_Shanti_Puja.webp",
    amount: 15000,
  },

  // ─── 9. PITRA DOSH SHANTI PUJA ────────────────────────────────
  {
    id: 9,
    slug: "pitra-dosh-nivaran",
    eyebrow: "For Ancestral Blessings, Marriage & Children",
    title: "Pitru Dosh Shanti Puja",
    deity: "Pitru Devatas — Ancestral Deities",
    description:
      "The Pitru Dosh Shanti Puja is a sacred Vedic ceremony of ancestral remembrance, gratitude, and spiritual liberation. Through the revered traditions of Pind Daan and Pitru Puja — performed at sacred tirthas — prayers are offered for the peace of departed ancestors. This puja also opens a pathway for devotees to seek blessings for marriage, parenthood, and lasting family prosperity, addressing challenges traditionally linked to unresolved ancestral karma.",
    benefits: [
      "Offers prayers for the peace and spiritual liberation of departed ancestors",
      "Seeks blessings for marriage — removes delays and invites a suitable match",
      "Prayers for parenthood, children's health, and the happiness of future generations",
      "Encourages gratitude, remembrance, and upholding family religious traditions",
      "Associated with resolving astrological challenges linked to Pitra Dosh",
    ],
    benefitChips: [
      { icon: "RiUserHeartLine", label: "Ancestral Peace"     },
      { icon: "RiHeartLine",     label: "Family Blessings"    },
      { icon: "RiHandHeartLine", label: "Marriage & Children" },
    ],
    whenToPerform:
      "Pitru Paksha, Amavasya, when a Vedic astrologer identifies Pitra Dosh, and on priest-advised auspicious dates",
    ceremonyInvolves:
      "Sankalp, ancestral invocation, Pind Daan and Tarpan offerings, Pitru Sukta recitation, Vishnu or Shiva worship, charitable food offerings, Aarti, and Prasad.",
    pujasamagri:
      "Black sesame, water, rice, Kusha grass, white flowers, fruits, food offerings, and priest-prescribed materials.",
    mantras:
      "Pitru Sukta, Pitru Tarpan mantras, and Vishnu/Shiva prayers as prescribed by the ceremony.",
    image: "/vedic_puja/Picture8.webp",
    amount: 5100,
  },

  // ─── 10. SHANI SADE SATI MANTRA JAAP ─────────────────────────
  {
    id: 10,
    slug: "shani-sade-sati-jaap",
    eyebrow: "For Patience, Discipline & Saturn's Grace",
    title: "Shani Sade Sati Mantra Jaap",
    deity: "Lord Shani — The Divine Dispenser of Justice",
    description:
      "The Shani Sade Sati — spanning approximately seven and a half years as Saturn transits three consecutive zodiac signs — is among the most significant phases in Vedic astrology. Rather than a period of suffering, it is a profound teacher of patience, discipline, and karmic accountability. This devotional Shani mantra Jaap puja is performed to seek Lord Saturn's grace, cultivate humility, reduce the hardships of this transit, and navigate it with inner strength and equanimity.",
    benefits: [
      "Seeks Lord Shani's grace and blessings during Sade Sati and Shani Dasha",
      "Cultivates patience, discipline, and responsible, purposeful action",
      "Reduces anxiety, mental stress, and obstacles associated with Saturn's influence",
      "Encourages humility, devotion, and reflective spiritual practice",
      "Daan and charitable acts associated with lightening karmic burdens",
    ],
    benefitChips: [
      { icon: "RiMedalLine",  label: "Patience & Discipline" },
      { icon: "RiShieldLine", label: "Saturn's Grace"        },
      { icon: "RiLeafLine",   label: "Inner Resilience"      },
    ],
    whenToPerform:
      "During active Sade Sati, Shani Dasha, or Shani Antardasha — particularly on Saturdays and following horoscope assessment",
    ceremonyInvolves:
      "Sankalp, Shani Dev worship, sesame oil offering, prescribed Shani mantra Jaap, devotional prayers, Daan and charitable offerings, Aarti, and Prasad.",
    pujasamagri:
      "Black sesame, sesame oil, black cloth where customary, blue/black flowers, fruits, Diya, and priest-prescribed materials.",
    mantras:
      "Om Sham Shanaishcharaya Namah — recited with the prescribed Jaap count by the conducting priest.",
    image: "/vedic_puja/sani_puja.webp",
    amount: 7100,
  },
];
