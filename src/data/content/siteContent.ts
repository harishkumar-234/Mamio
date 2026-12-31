export interface TrustPillar {
  title: string;
  tag: string;
  description: string;
  placeholderNote?: string;
}

export interface SampleReview {
  id: string;
  parentName: string;
  location: string;
  rating: number;
  quote: string;
  productName: string;
  isSample: true;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const MAMIO_DIFFERENCE_PILLARS: TrustPillar[] = [
  {
    title: 'Transparent Ingredient Disclosure',
    tag: 'Full Ingredient Clarity',
    description:
      'Every Mamio bar lists its ingredients openly — from Aqua and Sodium Hydroxide used in traditional soap making to Shea Butter, Coconut Oil, Olive Oil, Glycerin, Aloe Vera Extract, Cucumber Extract, Green Gram Lentil Coarse Powder, and Vitamin E Oil.',
  },
  {
    title: 'Crafted for Kids’ Bath Routines',
    tag: 'Product Information',
    description:
      'Designed alongside the six original friends of Mamio Town to make daily handwashing and bath time welcoming, imaginative, and consistent for families.',
  },
  {
    title: 'Manufacturing & Batch Standards',
    tag: 'Manufacturing Info (Placeholder)',
    description:
      'Detailed facility location, batch traceability workflow, and manufacturing license numbers will be published directly in this section once finalized.',
    placeholderNote: 'Editable placeholder — ready for verified Mamio manufacturing documentation.',
  },
  {
    title: 'Quality & Packaging Care',
    tag: 'Quality Info (Placeholder)',
    description:
      'Each bar is intended to be stored dry between uses on a draining soap dish. Verified quality assurance details and lab documentation placeholders will be linked here when supplied.',
    placeholderNote: 'Editable placeholder — no unverified certifications claimed.',
  },
];

export const OUR_STORY_CONTENT = {
  kicker: 'Our Story',
  headline: 'Where Everyday Bath Time Becomes a Quietly Magical World',
  introduction:
    'MAMIO was created around a simple wish shared by parents everywhere: turning daily cleansing from a hurried chore into a joyful ritual filled with warmth, storytelling, and honest ingredient transparency.',
  mission:
    'Our mission is to craft kids’ soaps with clearly disclosed ingredients while inviting children into Mamio Town — an imaginative community led by six original friends who celebrate kindness, curiosity, courage, and teamwork.',
  philosophy: [
    {
      title: 'Imagination Without Overstimulation',
      body: 'Mamio Town is a calm, visual storybook world. No noisy gimmicks — just warm architecture, floating bubbles, and six original characters kids love getting to know.',
    },
    {
      title: 'Respect for Parents’ Questions',
      body: 'Parents deserve clear facts, not inflated promises. We share what goes into our soap bars plainly, along with straightforward usage and bar care guidance.',
    },
    {
      title: 'Built Around Six Original Friends',
      body: 'Raul, Chiyan, Bubble, Rollo, Chumbo, and Bumper each bring a distinct spirit to Mamio Town — encouraging helpfulness, exploration, wonder, and caring community.',
    },
  ],
  editableHistoryPlaceholder:
    '[Brand Story Placeholder] Add Mamio’s founding story, founder’s note, and manufacturing workshop milestones here once approved for publication.',
};

export const SAMPLE_REVIEWS: SampleReview[] = [
  {
    id: 'rev-1',
    parentName: 'Ananya M. (Sample Review)',
    location: 'Bengaluru',
    rating: 5,
    quote:
      'Sample placeholder review: My kids love picking which Mamio Town friend joins bath time each evening, and I appreciate seeing every ingredient listed plainly.',
    productName: 'Mamio Town Six Friends Collection',
    isSample: true,
  },
  {
    id: 'rev-2',
    parentName: 'Karthik R. (Sample Review)',
    location: 'Chennai',
    rating: 5,
    quote:
      'Sample placeholder review: The lather rinses cleanly and the storybook theme makes handwashing after outdoor play so much easier.',
    productName: 'Rollo’s Botanical Trail Bar',
    isSample: true,
  },
  {
    id: 'rev-3',
    parentName: 'Meera S. (Sample Review)',
    location: 'Mumbai',
    rating: 5,
    quote:
      'Sample placeholder review: Warm, thoughtful presentation and clear bar care instructions. Looking forward to future launches from Mamio Town.',
    productName: 'Bubble’s Wonder Foam Bar',
    isSample: true,
  },
];

export const MAMIO_FAQS: FaqItem[] = [
  {
    question: 'What ingredients are used in Mamio kids’ soaps?',
    answer:
      'Our known ingredient list includes Aqua, Sodium Hydroxide (used in traditional soap saponification), Shea Butter, Coconut Oil, Olive Oil, Glycerin, Aloe Vera Extract, Cucumber Extract, Green Gram Lentil Coarse Powder, and Vitamin E Oil. Always review the final packaging label for batch-specific ingredient order.',
  },
  {
    question: 'Who are the six official characters of Mamio Town?',
    answer:
      'Mamio Town is home to six official friends: Raul (The Little Helper), Chiyan (The Adventure Leader), Bubble (The Wonder Finder), Rollo (The Brave Explorer), Chumbo (The Caring Companion), and Bumper (The Helping Hero).',
  },
  {
    question: 'Is the online shop currently processing real payments?',
    answer:
      'No. This website is currently a complete frontend shopping experience demonstration using sample prices and local browser storage. No real payments are charged and no sensitive card or banking credentials are transmitted.',
  },
  {
    question: 'How should we store Mamio soap bars between uses?',
    answer:
      'Keep each bar on a well-draining soap dish away from direct shower spray or standing water so it dries evenly between baths.',
  },
  {
    question: 'How can parents or retail partners contact MAMIO?',
    answer:
      'Visit our Contact page to use the frontend inquiry form or reach out using the official contact channels once published in the contact placeholders.',
  },
];

export const CONTACT_PLACEHOLDERS = {
  email: 'hello@mamio-placeholder.example',
  phone: '+91 00000 00000 (Placeholder)',
  address: 'Mamio Soap Studio — Official Address Placeholder, City, India',
  hours: 'Monday – Saturday, 9:30 AM – 6:30 PM IST (Placeholder)',
};
