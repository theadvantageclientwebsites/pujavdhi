export type BenefitItem = {
  icon: string; // react-icons name string — rendered in the card
  label: string;
};

export type PujaService = {
  id: number;
  slug: string;
  eyebrow: string;       // e.g. "FOR NEW BEGINNINGS"
  title: string;
  deity: string;
  description: string;
  benefits: string[];
  benefitChips: BenefitItem[]; // 3 icon+label chips shown in card
  whenToPerform: string;
  ceremonyInvolves: string;
  pujasamagri: string;
  mantras: string;
  image: string;
};

export const PUJA_SERVICES: PujaService[] = [
  {
    id: 1,
    slug: "ganesh-puja",
    eyebrow: "For New Beginnings",
    title: "Ganesh Puja",
    deity: "Lord Ganesha",
    description:
      "Invoke Vighnaharta's blessings for a smooth start, wisdom and success in all your endeavors.",
    benefits: [
      "Removal of obstacles and delays",
      "Invoked for wisdom, clarity and auspicious beginnings",
      "Ideal before new ventures, ceremonies and milestones",
      "Creates a devotional atmosphere of peace and positivity",
    ],
    benefitChips: [
      { icon: "RiShieldLine",   label: "Removes Obstacles"   },
      { icon: "RiMentalHealthLine", label: "Brings Wisdom"   },
      { icon: "RiSunLine",      label: "Supports New Beginnings" },
    ],
    whenToPerform:
      "New ventures, home entry, career growth, important beginnings",
    ceremonyInvolves:
      "Sankalp, Ganesh invocation, kalash and Ganapati worship, offerings of flowers and durva, sweets, mantra recitation, aarti and prasad.",
    pujasamagri:
      "Flowers, durva, modak/sweets, fruits, incense, diya, turmeric, kumkum, rice, water and customary puja items.",
    mantras: "Om Gam Ganapataye Namah; Ganapati Atharvashirsha may be included.",
    image: "/vedic_puja/ganesh_puja.webp",
  },
  {
    id: 2,
    slug: "rudra-abhishek",
    eyebrow: "For Purification & Peace",
    title: "Rudra Abhishek",
    deity: "Lord Shiva",
    description:
      "A sacred Shiva worship in which the Shiva Lingam is ceremonially bathed while Vedic mantras are recited.",
    benefits: [
      "Associated with purification and inner peace",
      "Seek Lord Shiva's blessings and protection",
      "Undertaken during difficult or transitional periods",
      "Encourages prayer, reflection and spiritual calm",
    ],
    benefitChips: [
      { icon: "RiDropLine",      label: "Purification"        },
      { icon: "RiShieldCheckLine", label: "Divine Protection" },
      { icon: "RiHeartLine",     label: "Inner Peace"         },
    ],
    whenToPerform:
      "Mondays, Pradosh, Shravan, transitional life periods",
    ceremonyInvolves:
      "Sankalp, Shiva invocation, abhishek with water and customary offerings, Rudra mantras, bilva leaves, flowers, aarti and prasad.",
    pujasamagri:
      "Water, milk, curd, honey, ghee, sugar, bilva leaves, flowers, sandalwood, fruits and customary offerings.",
    mantras: "Sri Rudram/Namakam-Chamakam and Maha Mrityunjaya Mantra.",
    image: "/vedic_puja/rudra_abhishek.webp",
  },
  {
    id: 3,
    slug: "satyanarayan-katha",
    eyebrow: "For Family Wellbeing",
    title: "Satyanarayan Vrat Katha",
    deity: "Lord Vishnu",
    description:
      "A traditional devotional ceremony dedicated to Lord Vishnu including worship, sacred Katha and prasad for peace and family wellbeing.",
    benefits: [
      "Seek divine blessings and grace",
      "Associated with peace and family wellbeing",
      "Performed for auspicious beginnings and milestones",
      "Encourages devotion, truthfulness and charitable giving",
    ],
    benefitChips: [
      { icon: "RiGroupLine",    label: "Family Harmony"      },
      { icon: "RiHeartLine",    label: "Divine Grace"        },
      { icon: "RiStarLine",     label: "Auspicious Blessings"},
    ],
    whenToPerform:
      "Full moon days, housewarming, achievements, family milestones",
    ceremonyInvolves:
      "Sankalp, Ganesh and kalash worship, Satyanarayan puja, Katha, aarti and prasad.",
    pujasamagri:
      "Panchamrit, fruits, flowers, tulsi, sweets, wheat/rava, incense, diya.",
    mantras: "Vishnu/Satyanarayan mantras and devotional prayers.",
    image: "/vedic_puja/Satyanarayan_Vrat_Katha.webp",
  },
  {
    id: 4,
    slug: "maha-mrityunjaya-jaap",
    eyebrow: "For Health & Protection",
    title: "Maha Mrityunjaya Jaap",
    deity: "Lord Shiva",
    description:
      "A traditional Shiva mantra practice centred on the Maha Mrityunjaya Mantra for protection, courage, peace and wellbeing.",
    benefits: [
      "Traditionally associated with protection and spiritual strength",
      "Undertaken during worry, difficulty or uncertainty",
      "Encourages prayer, calmness and devotion",
      "Often performed for personal or family wellbeing",
    ],
    benefitChips: [
      { icon: "RiHeartPulseLine", label: "Better Health"      },
      { icon: "RiShieldLine",     label: "Divine Protection"  },
      { icon: "RiLeafLine",       label: "Brings Peace"       },
    ],
    whenToPerform:
      "Difficult periods, illness, life transitions, personal prayer",
    ceremonyInvolves:
      "Sankalp, Shiva invocation, prescribed mantra repetitions, Shiva puja/abhishek, aarti and prasad.",
    pujasamagri:
      "Shiva puja items, water, milk, bilva leaves, flowers, incense, diya, fruits.",
    mantras: "Om Tryambakam Yajamahe... with the chosen jaap count.",
    image: "/vedic_puja/Maha_Mrityunjaya_Jaap_Puja.webp",
  },
  {
    id: 5,
    slug: "manglik-dosh-nivaran",
    eyebrow: "For Relationship Harmony",
    title: "Manglik Dosh Nivaran",
    deity: "Mangal / Lord Shiva",
    description:
      "A traditional astrological-religious ceremony for harmony in relationships and seeking blessings for Mangal considerations.",
    benefits: [
      "Seek harmony and auspiciousness in relationships",
      "Undertaken for Mangal considerations in a horoscope",
      "Prayers for stability, courage and balanced energy",
      "Included in pre-marriage religious observances",
    ],
    benefitChips: [
      { icon: "RiHeartLine",       label: "Relationship Harmony" },
      { icon: "RiStarLine",        label: "Auspiciousness"       },
      { icon: "RiShieldCheckLine", label: "Balanced Energy"      },
    ],
    whenToPerform:
      "Before marriage, horoscope-based recommendation",
    ceremonyInvolves:
      "Sankalp, Ganesh worship, Mangal mantra recitation, kalash puja, havan, aarti and prasad.",
    pujasamagri:
      "Red flowers, red cloth, kumkum, grains, fruits, sweets, ghee, havan samagri.",
    mantras: "Mangal/Angaraka mantras and Shiva prayers.",
    image: "/vedic_puja/Manglik_Dosh_Nivaran_Puja.webp",
  },
  {
    id: 6,
    slug: "kaal-sarp-dosh-nivaran",
    eyebrow: "For Spiritual Reassurance",
    title: "Kaal Sarp Dosh Nivaran",
    deity: "Lord Shiva & Naga Devatas",
    description:
      "A traditional remedial ritual for spiritual reassurance when a planetary combination is interpreted as Kaal Sarp Dosha.",
    benefits: [
      "Undertaken for spiritual reassurance and peace",
      "Seek relief from perceived obstacles or delays",
      "Associated with worship of Shiva and Naga Devatas",
      "Encourages prayer, discipline and positive intention",
    ],
    benefitChips: [
      { icon: "RiMindMap",         label: "Removes Dosha"     },
      { icon: "RiShieldLine",      label: "Spiritual Peace"   },
      { icon: "RiLeafLine",        label: "Positive Intention"},
    ],
    whenToPerform:
      "After astrologer's horoscope assessment, auspicious muhurat",
    ceremonyInvolves:
      "Sankalp, Ganesh puja, Shiva/Naga worship, mantra jaap, homa/havan, aarti and prasad.",
    pujasamagri:
      "Flowers, milk/water, fruits, sweets, sesame, grains, incense, diya, havan materials.",
    mantras: "Shiva, Naga and planetary mantras.",
    image: "/vedic_puja/Kaal_Sarp_Dosh_Nivaran_Puja.webp",
  },
  {
    id: 7,
    slug: "baglamukhi-mata-puja",
    eyebrow: "For Protection & Courage",
    title: "Baglamukhi Mata Puja",
    deity: "Maa Baglamukhi",
    description:
      "A Mahavidya worship associated with protection, focused speech, courage and overcoming adverse circumstances.",
    benefits: [
      "Traditionally associated with protection and strength",
      "Undertaken during periods of conflict or serious difficulty",
      "Seek clarity, confidence and control over speech",
      "Focused devotional and mantra practice",
    ],
    benefitChips: [
      { icon: "RiShieldCheckLine", label: "Protection"        },
      { icon: "RiVoiceprintLine",  label: "Focused Speech"    },
      { icon: "RiFireLine",        label: "Courage"           },
    ],
    whenToPerform:
      "Periods of conflict, adversity, or spiritual guidance",
    ceremonyInvolves:
      "Sankalp, deity invocation, yantra/mantra worship, offerings, mantra jaap, havan, aarti and prasad.",
    pujasamagri:
      "Yellow flowers and cloth, turmeric, sweets, fruits, incense, diya.",
    mantras: "Baglamukhi mantras as prescribed by the priest.",
    image: "/vedic_puja/Baglamukhi_Mata_Puja.webp",
  },
  {
    id: 8,
    slug: "navgrah-shanti-puja",
    eyebrow: "For Planetary Harmony",
    title: "Navgrah Shanti Puja",
    deity: "The Nine Grahas",
    description:
      "Traditional worship of the nine grahas to promote balance, peace and auspiciousness according to Hindu astrological traditions.",
    benefits: [
      "Performed for planetary harmony and peace",
      "Recommended for horoscope-based planetary considerations",
      "Seeking stability across family, work and personal life",
      "Structured prayer, mantra and devotional reflection",
    ],
    benefitChips: [
      { icon: "RiMoonLine",     label: "Planetary Harmony"   },
      { icon: "RiSunLine",      label: "Life Stability"      },
      { icon: "RiStarLine",     label: "Auspiciousness"      },
    ],
    whenToPerform:
      "Horoscope assessment, life transitions, auspicious dates",
    ceremonyInvolves:
      "Sankalp, Ganesh puja, kalash installation, nine graha worship, mantra jaap, havan, aarti and prasad.",
    pujasamagri:
      "Nine graha offerings, flowers, grains, fruits, cloth, incense, diya, ghee, havan materials.",
    mantras: "Individual Navagraha mantras and Surya prayers.",
    image: "/vedic_puja/Navgrah_Shanti_Puja.webp",
  },
  {
    id: 9,
    slug: "pitra-dosh-nivaran",
    eyebrow: "For Ancestral Blessings",
    title: "Pitra Dosh Nivaran",
    deity: "Pitru Devatas",
    description:
      "A traditional ancestral remembrance ceremony to honour ancestors and seek peace and blessings for the family.",
    benefits: [
      "Honour and remember ancestors",
      "Seek peace and blessings for the family",
      "Performed for Pitra-related astrological considerations",
      "Encourages gratitude, remembrance and charity",
    ],
    benefitChips: [
      { icon: "RiUserHeartLine", label: "Ancestral Peace"    },
      { icon: "RiHeartLine",     label: "Family Blessings"   },
      { icon: "RiHandHeartLine", label: "Gratitude & Charity"},
    ],
    whenToPerform:
      "Pitru Paksha, Amavasya, priest-advised dates",
    ceremonyInvolves:
      "Sankalp, ancestral invocation, tarpan/pind offerings, mantra recitation, Vishnu or Shiva worship, aarti and prasad.",
    pujasamagri:
      "Black sesame, water, rice, kusha grass, flowers, fruits, food offerings.",
    mantras: "Pitru prayers and Vishnu/Shiva mantras.",
    image: "/vedic_puja/Picture8.jpg",
  },
  {
    id: 10,
    slug: "shani-sade-sati-jaap",
    eyebrow: "For Patience & Strength",
    title: "Shani Sade Sati Jaap",
    deity: "Lord Shani",
    description:
      "A traditional devotional practice associated with Saturn and the Sade Sati period for peace and spiritual strength.",
    benefits: [
      "Peace and spiritual strength during challenging periods",
      "Associated with patience, discipline and responsible action",
      "Performed as horoscope-based remedial practice",
      "Encourages devotion, humility and reflection",
    ],
    benefitChips: [
      { icon: "RiMedalLine",    label: "Patience & Discipline" },
      { icon: "RiShieldLine",   label: "Spiritual Strength"    },
      { icon: "RiLeafLine",     label: "Inner Reflection"      },
    ],
    whenToPerform:
      "During Sade Sati or Shani-related periods, after horoscope assessment",
    ceremonyInvolves:
      "Sankalp, Shani Dev worship, oil offering, mantra jaap, prayers, charity/daan, aarti and prasad.",
    pujasamagri:
      "Black sesame, sesame oil, black cloth, flowers, fruits, diya.",
    mantras: "Shani mantra and related prayers.",
    image: "/vedic_puja/sani_puja.jpg",
  },
];
