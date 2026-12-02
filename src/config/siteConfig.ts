import {SocialIconName} from '../components/SocialIcons';

export interface SocialLink {
  id: SocialIconName;
  label: string;
  handle: string;
  url: string;
  external: boolean;
}

export interface PortfolioProject {
  slug: string;
  title: string;
  category:
    | 'Lead Magnets and Ebooks'
    | 'Advertising Creatives'
    | 'Content and Brand Development'
    | 'Editorial and Journalism Work'
    | 'Visual Communication'
    | 'Video and Multimedia';
  classification:
    | 'Client Case Study'
    | 'Brand Case Study'
    | 'Personal Initiative'
    | 'Academic & Leadership'
    | 'Editorial & Publication'
    | 'Practice Study';
  year: string;
  shortDescription: string;
  challenge: string;
  contribution: string;
  explanation: string;
  deliverables: string[];
  specimenType:
    | 'lead-magnet'
    | 'ad-creative'
    | 'brand-system'
    | 'journalism'
    | 'visual-comm'
    | 'multimedia';
  imageUrl?: string;
  coverPresentation?: boolean;
  documentUrl?: string;
  documentLabel?: string;
}

export interface ResourceItem {
  slug: string;
  title: string;
  subtitle: string;
  type: 'Book' | 'Ebook' | 'Educational Guide' | 'Essay' | 'Audio Chapter';
  pillar: 'Craft' | 'Character' | 'Conversation';
  status: 'Featured Publication' | 'Available' | 'In Development';
  featured?: boolean;
  summary: string;
  audience: string[];
  keyThemes: string[];
  accessUrl: string;
  selarUrl?: string;
  accessLabel: string;
  readTime: string;
  sampleExcerpts: {
    chapterLabel: string;
    heading: string;
    paragraphs: string[];
  }[];
}

export interface PillarItem {
  number: string;
  name: 'Craft' | 'Character' | 'Conversation';
  title: string;
  dimension: string;
  summary: string;
  topics: string[];
  purpose: string;
  imageUrl?: string;
  visualType: 'craft' | 'character' | 'conversation';
  linkedRoute: string;
  linkedLabel: string;
}

export const siteConfig = {
  brand: {
    name: 'Gabriel Kibali',
    title: 'Strategic Communication Professional',
    specialisation: 'Content & Brand Development',
    business: 'Dominates Global',
    descriptor: 'Authority Growth Partner',
    coreIdea: 'Turning expertise into communication that creates value.',
    slogan: 'Communicate, Influence and Dominate.',
    positioningStatement:
      'I help coaches, consultants and experts turn their knowledge and expertise into strategic communication that builds authority and wins qualified clients.',
  },

  contact: {
    email: 'gabrielkibali5@gmail.com',
    whatsappNumber: '+254799763566',
    whatsappUrl: 'https://wa.me/254799763566',
    // Paste your exact Selar Strategy Call URL when ready (e.g. "https://selar.co/...")
    selarStrategyCallUrl: 'https://selar.com',
    selarStrategyCallLabel: 'Book Lead Magnet Strategy Call on Selar',
    // Paste your exact Selar Honor Method URL when ready (e.g. "https://selar.co/...")
    selarHonorMethodUrl: 'https://selar.com',
    selarHonorMethodLabel: 'Buy The Honor Method on Selar',
    // Optional Calendly URL if also used alongside Selar
    calendlyUrl: '',
    portfolioPdfUrl: '/assets/aistudio/GABRIEL_KIBALI_CREATIVE_PORTFOLIO_2026_b801b0ea.pdf',
    meetingFormat: '1-on-1 Online Video Conversation',
    meetingFocus: 'Positioning, Content Structure, Lead Magnets & Creative Direction',
  },

  media: {
    heroPortraitUrl: '/assets/aistudio/Gabriel_Kibali_Potrait_b8c38430.jpeg',
    aboutPortraitUrl: '/assets/aistudio/Gabriel_Kibali_Potrait_b8c38430.jpeg',
    studioCraftImage: '/src/assets/images/pillar_craft_studio_1796187615118.jpg',
    leadMagnetImage: '/src/assets/images/lead_magnet_specimen_1796187614060.jpg',
  },

  socialLinks: [
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      handle: '+254 799 763 566',
      url: 'https://wa.me/254799763566',
      external: true,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'Gabriel Kibali',
      url: 'https://www.linkedin.com/in/gabriel-kibali-1103b7324',
      external: true,
    },
    {
      id: 'instagram',
      label: 'Instagram',
      handle: '@gabriel.kibali',
      url: 'https://www.instagram.com/gabriel.kibali/',
      external: true,
    },
    {
      id: 'tiktok',
      label: 'TikTok',
      handle: '@gabrielkibali_',
      url: 'https://www.tiktok.com/@gabrielkibali_',
      external: true,
    },
    {
      id: 'youtube',
      label: 'YouTube',
      handle: 'Gabriel Kibali',
      url: 'https://www.youtube.com/results?search_query=Gabriel+Kibali',
      external: true,
    },
    {
      id: 'email',
      label: 'Email',
      handle: 'gabrielkibali5@gmail.com',
      url: 'mailto:gabrielkibali5@gmail.com',
      external: false,
    },
  ] as SocialLink[],

  problemSection: {
    headline: 'Having expertise is one thing. Communicating it is another.',
    paragraphs: [
      'You can have years of experience, valuable insights and a service that genuinely helps people.',
      'But if your audience cannot understand what you offer, recognise your value or see why your expertise matters, that knowledge becomes difficult to translate into meaningful opportunities.',
      'The problem is not always a lack of content.',
      'Sometimes, it is a lack of clarity, structure and strategic communication.',
    ],
    challenges: [
      {
        index: '01',
        title: 'Expertise without structure',
        description:
          'Valuable knowledge that has not been packaged into accessible content and resources.',
      },
      {
        index: '02',
        title: 'Visibility without direction',
        description:
          'Consistent posting without a clear communication strategy.',
      },
      {
        index: '03',
        title: 'Advertising without meaningful messaging',
        description:
          'Creative materials that attract attention but do not adequately communicate value.',
      },
    ],
    closingLine: 'This is where strategic communication makes a difference.',
  },

  services: [
    {
      code: 'A',
      title: 'Strategic Content and Brand Development',
      summary:
        'Developing a clear communication direction that connects your expertise, positioning, audience and professional identity.',
      details:
        'We examine what you know, who needs it most, and how your voice, messaging pillars and visual identity should come together so every piece of communication builds cumulative trust.',
      outcomes: [
        'Clear positioning and audience messaging framework',
        'Structured content pillars tied to your core offers',
        'Cohesive editorial and visual brand direction',
      ],
    },
    {
      code: 'B',
      title: 'Lead Magnet Development',
      summary:
        'Transforming your knowledge into structured, useful and professionally designed resources that help your audience understand your expertise.',
      details:
        'Rather than generic checklists, we shape your methodology into substantial intellectual assets that prospective clients read, keep and share.',
      outcomes: [
        'Ebooks and flagship methodology guides',
        'Downloadable resources and educational PDFs',
        'Authority-building long-form editorial assets',
      ],
    },
    {
      code: 'C',
      title: 'Advertising Creative Development',
      summary:
        'Developing advertising concepts, copy and visual creatives that communicate your offer and speak to the appropriate audience.',
      details:
        'Effective paid communication starts with message resonance. Every ad concept pairs clear problem framing with disciplined visual hierarchy.',
      outcomes: [
        'Concept development and audience-led hooks',
        'Direct-response and authority-driven ad copy',
        'Static and modular visual creative systems',
      ],
    },
    {
      code: 'D',
      title: 'Media Buying and Campaign Support',
      summary:
        'Using paid advertising strategically to distribute communication, reach intended audiences and support lead-generation objectives.',
      details:
        'With structured campaign architecture and creative testing, paid distribution extends the reach of your strongest ideas and lead magnets to qualified decision-makers.',
      outcomes: [
        'Campaign architecture aligned with funnel stage',
        'Audience research and structured targeting',
        'Creative testing cadence and message refinement',
      ],
    },
  ],

  approachStages: [
    {
      step: '01',
      title: 'Understand',
      description:
        'Understand your expertise, audience, offer and communication challenges.',
    },
    {
      step: '02',
      title: 'Structure',
      description:
        'Organise your knowledge into clear messages, content and useful resources.',
    },
    {
      step: '03',
      title: 'Communicate',
      description:
        'Develop written, visual and advertising materials that communicate your value.',
    },
    {
      step: '04',
      title: 'Position',
      description:
        'Ensure your communication works together to build authority and support meaningful business objectives.',
    },
  ],

  proofDisciplines: [
    {
      title: 'Journalism and Research',
      summary:
        'A background in journalism that informs how I research, investigate, structure information and communicate complex ideas clearly.',
    },
    {
      title: 'Writing and Content Development',
      summary:
        'Experience developing ebooks, educational resources, articles, scripts, captions and structured communication materials.',
    },
    {
      title: 'Visual Communication and Design',
      summary:
        '3+ years of practical creative experience translating ideas into editorial publications, brand identities, rate cards, and advertising creatives using Adobe Creative Suite.',
    },
    {
      title: 'Media Buying and Strategic Advertising',
      summary:
        'Certified media-buying training and practical understanding of advertising platforms, audience targeting, campaign structure and creative testing.',
    },
  ],

  experienceTimeline: [
    {
      period: 'Foundation',
      role: 'Journalism & Visual Communication Practice (3+ Years)',
      context: 'Multimedia University · Communication, Journalism & Design',
      description:
        'Trained in investigative questioning, structured reporting, typography and information hierarchy—approaching design as a communication discipline rather than mere decoration.',
    },
    {
      period: 'Leadership',
      role: 'Chairperson, Multimedia University Journalism Students Association',
      context: 'Student Leadership & Editorial Governance',
      description:
        'Led student journalists and editorial initiatives, coordinating programmes, association communications and campus media standards.',
    },
    {
      period: 'Creative Production',
      role: 'Editorial Design, Brand Systems & Multimedia',
      context: 'Adobe Photoshop, Illustrator, InDesign, Premiere Pro & AI Workflows',
      description:
        'Developed complete brand identities, digital publications, corporate communications, broadcast graphics, social carousels and AI-assisted creative systems.',
    },
    {
      period: 'Strategic Distribution',
      role: 'Certified Media-Buying Training & Dominates Global',
      context: 'Content & Brand Development · Authority Growth Partner',
      description:
        'Integrated certified media-buying methodology with editorial strategy and brand design to help coaches, consultants and experts reach qualified audiences.',
    },
  ],

  portfolioCategories: [
    'All Work',
    'Content and Brand Development',
    'Visual Communication',
    'Lead Magnets and Ebooks',
    'Editorial and Journalism Work',
    'Advertising Creatives',
    'Video and Multimedia',
  ] as const,

  projects: [
    {
      slug: 'dominates-global-brand-identity',
      title: 'Dominates Global — Full Brand Identity & Application System',
      category: 'Content and Brand Development',
      classification: 'Brand Case Study',
      year: '2026',
      shortDescription:
        'Complete visual identity, dG combination mark, typography system, stationery suite, signage, and authority content carousels for the consultancy.',
      challenge:
        'Establishing a distinctive, cohesive visual and digital presence across social media and physical touchpoints that communicates clarity, professionalism and authority.',
      contribution:
        'Developed the full brand identity and creative direction—including the primary dG monogram and wordmark, Midnight Navy (#0F172A), Rich Gold (#C89B3C) and Warm White (#F8FAFC) colour system, stationery, apparel mockups and authority carousels.',
      explanation:
        'A multi-functional brand identity built around a timeless combination mark and clear visual rules that scale cleanly across digital platforms and print collateral.',
      deliverables: [
        'Primary logo, dG monogram & wordmark system',
        'Colour & typography specification (Gilroy & Montserrat)',
        'Stationery, apparel & signage applications',
        'Digital authority carousel templates',
      ],
      specimenType: 'brand-system',
      imageUrl: '/src/assets/portfolio/dominates_global_brand_2.jpg',
    },
    {
      slug: 'beauty-by-lynne-identity-and-rate-card',
      title: 'Beauty By Lynne — Brand Identity & Bridal Rate Card System',
      category: 'Visual Communication',
      classification: 'Client Case Study',
      year: '2026',
      shortDescription:
        'Monogram, pictorial silhouette logo and structured bridal rate card designed to clarify offers and pricing, contributing to a 50% sales increase (Jan–Sep 2026).',
      challenge:
        'The make-up brand faced inconsistent offer presentation and a lack of pricing clarity for studio, house-call and bridal clients.',
      contribution:
        'Created the BL monogram and pictorial silhouette wordmark alongside a clear, structured bridal and studio rate card using Adobe Photoshop.',
      explanation:
        'By organising service tiers and booking terms into a clean visual rate card paired with a confident brand mark, prospective clients could understand packages immediately—resulting in a 50% increase in sales over 9 months (Jan–Sep 2026) and consistent wedding bookings from social leads.',
      deliverables: [
        'Combination mark (BL monogram, silhouette & wordmark)',
        'Structured bridal & studio rate card',
        'Booking terms and social contact hierarchy',
      ],
      specimenType: 'visual-comm',
      imageUrl: '/src/assets/portfolio/beauty_by_lynne.jpg',
    },
    {
      slug: 'the-modern-african-table-editorial-publication',
      title: 'The Modern African Table — Editorial & Publication Design',
      category: 'Lead Magnets and Ebooks',
      classification: 'Editorial & Publication',
      year: '2026',
      shortDescription:
        'Cover design and editorial publication architecture for “The Modern African Table: 12 Comforting Recipes Inspired by East African Flavours” by Nancy Atieno.',
      challenge:
        'Crafting a warm, contemporary culinary publication cover that pairs editorial typography with vibrant East African food photography while maintaining crisp readability and visual hierarchy.',
      contribution:
        'Directed the editorial cover composition, serif and sans-serif typographic pairing, accent callout block, author attribution framing, and publication layout structure.',
      explanation:
        'Intentional editorial design elevates culinary storytelling—balancing generous white space, warm accent tones and disciplined typographic hierarchy so the publication feels both inviting and collectible.',
      deliverables: [
        'Publication cover composition and visual hierarchy',
        'Editorial typography pairing and accent callout system',
        'Print and digital recipe publication direction',
      ],
      specimenType: 'lead-magnet',
      imageUrl: '/assets/aistudio/837776213_1084910217860814_2469841399835697505_n_591cef47.jpg',
      coverPresentation: true,
    },
    {
      slug: 'kephsa-research-hub-2026-writers-notes',
      title: 'KEPhSA Research Hub 2026 — Writer’s Notes ("Turning Research into Impact")',
      category: 'Editorial and Journalism Work',
      classification: 'Editorial & Publication',
      year: '2026',
      shortDescription:
        'A six-part pharmacy and public-health editorial digest translating academic reviews—spanning AI precision dosing, Kenya’s SHA healthcare financing, AMR, TikTok health misinformation, youth digital health behaviour, and PMOS—into clear, readable briefs.',
      challenge:
        'Complex pharmaceutical and public-health literature reviews often remain inaccessible outside academic journals, making it difficult for clinicians, students and policymakers to grasp key clinical evidence and real-world gaps quickly.',
      contribution:
        'Structured and designed the six-issue editorial publication format—organising research backgrounds, database methodologies, evidence takeaways, callout statistics and key take-home messages into clear multi-column broadsheet spreads.',
      explanation:
        'Combining editorial journalism and information hierarchy across six distinct research groups (Bayesian MIPD vs. machine learning, SHA transition and medicine access in Kenya, Tithonia diversifolia AMR risks, TikTok herbal supplement claims, African youth online health-seeking behaviour, and the 2026 PCOS-to-PMOS shift), this publication turns dense clinical findings into actionable public-health communication.',
      deliverables: [
        'Six-part Writer’s Note editorial publication layout',
        'Structured evidence & take-home message hierarchy',
        'Visual callout systems for clinical & policy data',
        'Multi-page print and digital PDF edition',
      ],
      specimenType: 'journalism',
      imageUrl: '/src/assets/portfolio/kephsa_writers_notes.jpg',
      documentUrl: '/assets/aistudio/KEPhSA_Research_Hub_2026_Combined_Writer_s_Notes_7fb95e15.pdf',
      documentLabel: 'View Full Publication (PDF)',
    },
    {
      slug: 'corporate-and-institutional-communications',
      title: 'KTDA & Multimedia University (MMUJSA) — Institutional Communications',
      category: 'Editorial and Journalism Work',
      classification: 'Academic & Leadership',
      year: '2026',
      shortDescription:
        'Stakeholder communication materials for KTDA Holdings and official executive recruitment communications for the Multimedia University Journalism Students Association.',
      challenge:
        'Presenting multi-audience stakeholder benefits and formal association leadership vacancies in single-frame formats without losing clarity.',
      contribution:
        'Structured dual-audience comparison layouts for KTDA farmers and international markets, and directed official vacancy communications as MMUJSA Chairperson.',
      explanation:
        'Institutional communication demands accuracy, clear hierarchy and immediate scannability so stakeholders and candidates know what applies to them and how to act.',
      deliverables: [
        'Multi-audience stakeholder informational layouts',
        'Official association recruitment & application posters',
        'Journalistic editorial governance',
      ],
      specimenType: 'journalism',
      imageUrl: '/src/assets/portfolio/institutional_comms.jpg',
    },
    {
      slug: 'social-media-adverts-and-ai-creatives',
      title: 'Social Media Digital Adverts & AI-Assisted Creative Systems',
      category: 'Advertising Creatives',
      classification: 'Client Case Study',
      year: '2026',
      shortDescription:
        'Direct-response digital adverts for consumer brands (Organic Paradise, ORS, Unicolour) alongside AI-assisted visual concept production.',
      challenge:
        'Communicating clear product benefits, pricing updates and service offers across competitive social feeds where viewers scroll past generic visuals.',
      contribution:
        'Produced product-focused ad creatives, value-proposition messaging and AI-assisted photographic concepts while maintaining human art direction and brand consistency.',
      explanation:
        'Combining direct-response messaging discipline with modern AI-assisted ideation accelerates visual production without sacrificing clarity or brand fit.',
      deliverables: [
        'Product & price-offer social adverts',
        'Dominates Global consultant authority ads',
        'AI-assisted creative concept exploration',
      ],
      specimenType: 'ad-creative',
      imageUrl: '/src/assets/portfolio/social_ad_campaigns.jpg',
    },
    {
      slug: 'mmu-radio-and-authority-carousels',
      title: 'MMU Radio Broadcast Series & Dominates Global Authority Carousels',
      category: 'Video and Multimedia',
      classification: 'Academic & Leadership',
      year: '2026',
      shortDescription:
        'On-air show visual identities for MMU Radio (Business Monday & Breakfast) paired with educational carousel systems for thought leaders.',
      challenge:
        'Creating consistent, recognisable visual formats for recurring radio broadcasts and multi-slide LinkedIn/Instagram educational carousels.',
      contribution:
        'Designed modular show announcement templates for guest episodes and wrote/designed the Dominates Global "Expertise Alone Doesn’t Create Authority" carousel sequence.',
      explanation:
        'Consistent visual templates reduce turnaround time for recurring shows while reinforcing audience recognition across live broadcasts and social feeds.',
      deliverables: [
        'MMU Radio Business Monday & Breakfast broadcast templates',
        'Dominates Global multi-slide educational carousels',
        'Cross-platform visual consistency system',
      ],
      specimenType: 'multimedia',
      imageUrl: '/src/assets/portfolio/mmu_radio_series.jpg',
    },
  ] as PortfolioProject[],

  resources: [
    {
      slug: 'the-honor-method',
      title: 'The Honor Method',
      subtitle: 'Honor is more than a word. It is a way of relating to people.',
      type: 'Book',
      pillar: 'Character',
      status: 'Featured Publication',
      featured: true,
      summary:
        'The Honor Method explores the principles behind meaningful human relationships, friendships, mentorship and personal conduct. It examines everyday behaviours that influence how we treat people, build trust and sustain meaningful connections.',
      audience: [
        'Professionals and leaders who care about how character shapes long-term influence',
        'Mentors and mentees building high-trust working and personal relationships',
        'Individuals seeking practical, grounded principles for everyday conduct',
      ],
      keyThemes: [
        'Honour as consistent conduct rather than public performance',
        'The quiet architecture of lasting friendships and mutual respect',
        'Mentorship, stewardship and learning from those ahead of you',
        'How everyday integrity builds durable personal and professional trust',
      ],
      accessUrl: '#request-honor-method',
      selarUrl: 'https://selar.com',
      accessLabel: 'Buy The Honor Method on Selar',
      readTime: 'Book · Sample Excerpts Available',
      sampleExcerpts: [
        {
          chapterLabel: 'Opening Principle',
          heading: 'Honor Begins Where Observation Ends',
          paragraphs: [
            'Most people think of honor as something grand—a title conferred in a hall, a public gesture, or a formal acknowledgement when others are watching. Yet the true measure of honor rarely appears on a stage.',
            'It shows up in how we speak about someone when they are not in the room. It shows up in whether we keep small promises when breaking them would carry no immediate penalty. It shows up in how we treat people who hold no obvious advantage for us.',
            'When honor becomes a habit of conduct rather than an occasional display, it quietly transforms the quality of every relationship we keep.',
          ],
        },
        {
          chapterLabel: 'On Mentorship & Friendship',
          heading: 'Trust Is Built in Ordinary Moments',
          paragraphs: [
            'Meaningful friendships and enduring mentorships are rarely sustained by grand declarations. They are sustained by attentiveness, reliability and restraint.',
            'To honor another person is to take their time, dignity and perspective seriously—to listen before answering, to challenge with respect, and to remain dependable when convenience pulls the other way.',
          ],
        },
      ],
    },
    {
      slug: 'structuring-expertise-into-lead-magnets',
      title: 'Structuring Expertise Into Useful Lead Magnets',
      subtitle: 'Moving beyond generic checklists toward resources people keep and apply.',
      type: 'Educational Guide',
      pillar: 'Craft',
      status: 'Available',
      summary:
        'A practical breakdown of how coaches and consultants can audit their core methodology, isolate one clear audience problem and package the answer into a structured digital publication.',
      audience: [
        'Coaches and independent consultants preparing their first flagship guide',
        'Experts whose current downloads attract low-intent subscribers',
      ],
      keyThemes: [
        'Problem-specific framing over broad topic summaries',
        'Editorial hierarchy that encourages completion',
        'Connecting a resource naturally to a strategy conversation',
      ],
      accessUrl: '#book-strategy-call',
      accessLabel: 'Discuss This Framework',
      readTime: '8 min read',
      sampleExcerpts: [
        {
          chapterLabel: 'Core Premise',
          heading: 'A Lead Magnet Is a Proof of Thinking',
          paragraphs: [
            'Before a prospective client ever gets on a call with you, your resource is already speaking on your behalf. If it reads like a rushed collection of surface tips, it lowers confidence rather than raising it.',
            'When a guide explains a real problem with clarity, structure and respect for the reader’s intelligence, it establishes authority before a single sales conversation begins.',
          ],
        },
      ],
    },
    {
      slug: 'clarity-before-campaigns',
      title: 'Clarity Before Campaigns: Why Messaging Precedes Media Buying',
      subtitle: 'Paid distribution amplifies the message you already have.',
      type: 'Essay',
      pillar: 'Craft',
      status: 'Available',
      summary:
        'An examination of why advertising creative and audience targeting depend on foundational positioning—and how to diagnose messaging friction before scaling ad spend.',
      audience: [
        'Service providers preparing to invest in paid advertising',
        'Founders struggling with creative that draws clicks without qualified enquiries',
      ],
      keyThemes: [
        'Diagnosing offer clarity before adjusting targeting',
        'Writing creative that speaks to one informed reader',
        'Aligning ad promise with landing page continuity',
      ],
      accessUrl: '#book-strategy-call',
      accessLabel: 'Request Strategy Conversation',
      readTime: '6 min read',
      sampleExcerpts: [
        {
          chapterLabel: 'Editorial Note',
          heading: 'Distribution Cannot Rescue Unclear Value',
          paragraphs: [
            'Advertising platforms are remarkably efficient at putting your message in front of people. What they cannot do is translate vague positioning into buyer conviction.',
            'Before testing hooks or budgets, ask a simpler question: if the right client read this today, would they immediately recognise the problem it solves and why it matters?',
          ],
        },
      ],
    },
    {
      slug: 'journalism-habits-in-business-communication',
      title: 'What Journalism Teaches Business Communication',
      subtitle: 'Inquiry, structure and restraint in an age of noisy marketing.',
      type: 'Essay',
      pillar: 'Conversation',
      status: 'Available',
      summary:
        'Reflections on applying journalistic discipline—asking better questions, verifying facts and leading with substance—to modern brand and content development.',
      audience: [
        'Thought leaders seeking a calmer, more credible voice online',
        'Writers and strategists building authority-driven content',
      ],
      keyThemes: [
        'Leading with evidence rather than inflated adjectives',
        'Structuring long-form ideas for busy decision-makers',
        'The ethics of clear public communication',
      ],
      accessUrl: '#book-strategy-call',
      accessLabel: 'Explore Content Strategy',
      readTime: '5 min read',
      sampleExcerpts: [
        {
          chapterLabel: 'Perspective',
          heading: 'Clarity Is a Form of Respect',
          paragraphs: [
            'Journalism trains you to respect the reader’s time. Every paragraph must earn its place; every claim must rest on something solid.',
            'When professionals bring that same discipline into their content and brand communication, they stand apart immediately from the noise around them.',
          ],
        },
      ],
    },
    {
      slug: 'honor-method-audio-reflections',
      title: 'The Honor Method — Audio Chapter Reflections',
      subtitle: 'Spoken reflections and companion audio notes in development.',
      type: 'Audio Chapter',
      pillar: 'Character',
      status: 'In Development',
      summary:
        'Companion spoken-word chapters expanding on themes from The Honor Method, recorded for listeners who prefer reflective audio essays.',
      audience: [
        'Readers of The Honor Method',
        'Professionals commuting or reflecting on leadership and character',
      ],
      keyThemes: [
        'Spoken essays on conduct and mentorship',
        'Companion questions for personal reflection',
      ],
      accessUrl: '#request-honor-method',
      accessLabel: 'Join Release Notification',
      readTime: 'Audio Series · In Production',
      sampleExcerpts: [
        {
          chapterLabel: 'Production Note',
          heading: 'Audio Edition Outline',
          paragraphs: [
            'Audio chapters are currently being prepared to accompany written editions of The Honor Method, allowing readers to revisit core principles in spoken format.',
          ],
        },
      ],
    },
  ] as ResourceItem[],

  threePillars: [
    {
      number: '01',
      name: 'Craft',
      title: '01. Craft: Expertise Into Communication',
      dimension: 'The professional dimension.',
      summary:
        'This pillar explores how knowledge, experience and expertise can be transformed into clear, useful and strategic communication.',
      topics: [
        'Lead magnet development',
        'Strategic messaging',
        'Advertising creative development',
        'Content strategy and systems',
        'Brand development',
        'Media buying',
        'Visual communication',
        'AI and creative workflows',
      ],
      purpose:
        'Its purpose is to demonstrate professional expertise, strategic thinking and practical understanding of how communication supports business objectives.',
      imageUrl: '/src/assets/images/pillar_craft_studio_1796187615118.jpg',
      visualType: 'craft',
      linkedRoute: '/what-i-do',
      linkedLabel: 'Explore Services & Craft',
    },
    {
      number: '02',
      name: 'Character',
      title: '02. Character: The Honor Method',
      dimension: 'The personal development dimension.',
      summary:
        'This pillar explores the principles that shape how we conduct ourselves, relate to people and build meaningful relationships.',
      topics: [
        'Honour and integrity',
        'Discipline and personal development',
        'Relationships and friendships',
        'Mentorship',
        'Human behaviour',
        'Character and responsibility',
        'Practical lessons for everyday life',
      ],
      purpose:
        'The Honor Method serves as a central intellectual resource within this pillar. Its purpose is to communicate the importance of character, thoughtful relationships and personal growth.',
      visualType: 'character',
      linkedRoute: '/resources/the-honor-method',
      linkedLabel: 'Explore The Honor Method',
    },
    {
      number: '03',
      name: 'Conversation',
      title: '03. Conversation: Journalism, Guests and Ideas',
      dimension: 'The intellectual and social dimension.',
      summary:
        'This pillar explores ideas, perspectives and conversations that deepen understanding of the world around us.',
      topics: [
        'Journalism and media',
        'Interviews and conversations',
        'Society and contemporary issues',
        'Technology and AI',
        'Communication and public discourse',
        'Guest perspectives from different professions and backgrounds',
        'Global ideas and emerging developments',
      ],
      purpose:
        'Its purpose is to create room for curiosity, informed perspectives, thoughtful dialogue and knowledge exchange.',
      visualType: 'conversation',
      linkedRoute: '/resources',
      linkedLabel: 'Explore Essays & Discourse',
    },
  ] as PillarItem[],

  strategyCallTopics: [
    'Your current positioning',
    'Your audience and offer',
    'Your content and communication challenges',
    'Lead magnet opportunities',
    'Advertising creative requirements',
    'Possible next steps',
  ],

  faqs: [
    {
      question: 'Who do you work with?',
      answer:
        'I work primarily with coaches, consultants, independent experts, professional service providers, knowledge-based entrepreneurs, executives and thought leaders who have substantive expertise and want to communicate it more clearly to win qualified clients.',
    },
    {
      question: 'What services do you offer?',
      answer:
        'My work spans four core areas: Strategic Content and Brand Development, Lead Magnet Development (such as ebooks, guides and educational PDFs), Advertising Creative Development, and Media Buying and Campaign Support.',
    },
    {
      question: 'Do you develop lead magnets from existing expertise?',
      answer:
        'Yes. Many experts already possess deep knowledge in calls, notes, workshops or client sessions. I help extract, structure, write and design that expertise into cohesive lead magnets that demonstrate your thinking.',
    },
    {
      question: 'Do you also develop advertising creatives?',
      answer:
        'Yes. I develop advertising concepts, persuasive editorial copy and visual creatives designed to clearly communicate your offer and attract the right audience—without relying on hype or generic templates.',
    },
    {
      question: 'Do you offer media buying services?',
      answer:
        'Yes. Backed by certified media-buying training, I provide campaign support—structuring paid distribution, audience targeting and creative testing so your communication reaches qualified prospects consistently.',
    },
    {
      question: 'Can I work with you on a single project?',
      answer:
        'Yes. Depending on where you are, we can focus on a defined single project—such as developing a flagship lead magnet, establishing your positioning and content direction, or building an advertising creative suite—or explore ongoing strategic support.',
    },
    {
      question: 'How does the strategy call work?',
      answer:
        'The strategy call is a focused, structured conversation to understand where you are, diagnose your communication challenges, review your positioning, offer and audience, and explore practical next steps together.',
    },
    {
      question: 'Where can I view your previous work?',
      answer:
        'You can explore my Work page, which showcases brand identity, editorial design, institutional communications, advertising creatives and multimedia work, or view the full 2026 Creative Portfolio PDF directly.',
    },
    {
      question: 'How can I access your resources?',
      answer:
        'Visit the Resources library to read sample excerpts from The Honor Method, purchase the book via Selar, or browse educational guides and essays.',
    },
  ],
};
