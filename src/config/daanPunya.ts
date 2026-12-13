export type DaanPackage = {
  label: string;       // e.g. "Brahman Bhoj for 1 Person"
  amount: number;      // in paise
};

export type DaanService = {
  id:          number;
  slug:        string;
  title:       string;
  eyebrow:     string;
  description: string;
  benefits:    string[];
  packages:    DaanPackage[];
  image:       string;
};

export const DAAN_SERVICES: DaanService[] = [

  // ─── 1. Brahman Bhoj ───────────────────────────────────────────
  {
    id: 1,
    slug: "brahman-bhoj",
    title: "Brahman Bhoj",
    eyebrow: "Sacred Feast for the Learned",
    description:
      "Brahman Bhoj is the sacred tradition of feeding learned Brahmins. The shastras hold that food offered to a Brahmin with respect reaches the devtas and the ancestors alike. This is why Brahman Bhoj follows nearly every major puja, shradh, and family milestone.",
    benefits: [
      "Growth in income and earnings (Rajasva Prapti)",
      "Success and recognition (Yash)",
      "Honour and respect in society (Maan)",
      "Lasting prestige and standing (Pratishtha)",
      "Advancement in position (Pad)",
      "The blessings of the ancestors (Pitra Labh)",
      "Happiness within the family (Parivarik Sukh)",
      "Happiness of children (Santaan Sukh)",
      "Attainment of Lakshmi (Lakshmi Prapti)",
    ],
    packages: [
      { label: "Brahman Bhoj for 1 Brahmin with ₹101 Dakshina", amount:  80000 },
      { label: "Brahman Bhoj for 5 Brahmins with ₹101 Each",    amount: 350000 },
      { label: "Brahman Bhoj for 11 Brahmins with ₹101 Each",   amount: 750000 },
    ],
    image: "/daan_punya/brahman_bhoj.webp",
  },

  // ─── 2. Feed Unprivileged Children ────────────────────────────
  {
    id: 2,
    slug: "feed-unprivileged-children",
    title: "Feed Unprivileged Children",
    eyebrow: "Deen Bandhu Baal Bhoj",
    description:
      "Annadaan, the gift of food, is called the mahadaan — the greatest of all gifts. The shastras place it above every other charity, because food is the one gift that satisfies completely. This bhoj feeds the children who need that friend most.",
    benefits: [
      "The great merit of annadaan, the highest daan (Mahadaan Punya)",
      "The blessings of Annapurna Mata over the home",
      "Freedom from want and scarcity in the family (Daridrya Nashan)",
      "Happiness and well-being of one's own children (Santaan Sukh)",
      "Growth of wealth that is shared and blessed (Lakshmi Kripa)",
    ],
    packages: [
      { label: "Feed 5 Children  (5–10 children)",   amount:  90000 },
      { label: "Feed 11 Children (11–20 children)",  amount: 175000 },
      { label: "Feed 21 Children (21–50 children)",  amount: 335000 },
    ],
    image: "/daan_punya/feed_children.webp",
  },

  // ─── 3. Feed Cow ───────────────────────────────────────────────
  {
    id: 3,
    slug: "feed-cow",
    title: "Feed Cow",
    eyebrow: "Gau Grass Feeding",
    description:
      "Kamdhenu is the divine cow of Hindu tradition — the wish-fulfilling cow who carries in her body all the gods, all the sacred rivers, and all the elements of the cosmos. To worship Kamdhenu is to ask the most generous mother of the universe for her blessing.",
    benefits: [
      "The divine blessings of Lord Krishna",
      "Removal of all negative karma",
      "Prevention of Nadi Dosh in marriage",
      "Salvation and spiritual liberation (Moksha)",
      "Freedom from unknown fears (Agyat Bhay Mukti)",
    ],
    packages: [
      { label: "Chana, Gud & Hara Ghaas Seva (1 Cow)",   amount:  90000 },
      { label: "Chana, Gud & Hara Ghaas Seva (5 Cows)",  amount: 400000 },
      { label: "Chana, Gud & Hara Ghaas Seva (11 Cows)", amount: 850000 },
    ],
    image: "/daan_punya/feed_cow.webp",
  },

  // ─── 4. Donate Blanket ─────────────────────────────────────────
  {
    id: 4,
    slug: "donate-blanket",
    title: "Donate Blanket",
    eyebrow: "Kambal Daan",
    description:
      "Vastra daan, the gift of clothing, ranks among the most meritorious charities in the shastras. A blanket given in winter is its purest form. It answers a real and immediate suffering.",
    benefits: [
      "The high merit of vastra daan (Vastra Daan Punya)",
      "Pacification of Shani Dev's negative influence",
      "Relief during Sade Sati, Dhaiya, and Shani Mahadasha",
      "Protection from hardship and suffering",
      "Peace, comfort, and well-being in the home",
    ],
    packages: [
      { label: "Blanket Donation for 2 People",  amount: 125000 },
      { label: "Blanket Donation for 5 People",  amount: 285000 },
      { label: "Blanket Donation for 11 People", amount: 660000 },
    ],
    image: "/daan_punya/donate_blanket.webp",
  },
];
