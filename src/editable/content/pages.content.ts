export const pagesContent = {
  home: {
    metadata: {
      title: 'Latest articles and business listings',
      description: 'Read the latest articles on home, health, technology and business, and find local companies in the listings directory.',
      openGraphTitle: 'Latest articles and business listings',
      openGraphDescription: 'Read the latest articles and find local companies in the listings directory.',
      keywords: ['articles', 'guides', 'business listings', 'local businesses'],
    },
    hero: {
      badge: 'Stay informed with the latest articles and insights.',
      // Rendered as: "Discover {Site}'s latest" + blue italic "updates."
      title: ['Discover', 'latest', 'updates.'],
      description: 'Practical guides on home, health, technology and business, alongside companies you can contact directly.',
    },
    listings: {
      title: 'Businesses to',
      accent: 'know.',
      description: 'See where they are, what they offer and how to reach them.',
    },
    intro: {
      paragraphs: ['Articles and business listings share one home, so a good read and the right company are never far apart.'],
    },
    cta: {
      title: 'Read smarter with',
      titleEnd: 'and find the right business.',
      description: 'Browse every article, or go straight to the listings directory.',
      primaryCta: { label: 'Browse articles', href: '/article' },
      secondaryCta: { label: 'Browse listings', href: '/listing' },
    },
    taskSection: {
      heading: 'Latest {label}',
      descriptionSuffix: 'Browse the newest posts in this section.',
    },
  },
  about: {
    badge: 'What this site is for',
    title: 'Good reads and good businesses,',
    accent: 'together.',
    description: 'We publish articles people can act on and keep a directory of businesses they can contact.',
    paragraphs: [
      'Articles cover everyday decisions: looking after a home, choosing care, running a company, planning a trip. Each one is filed by category so related reading is easy to find.',
      'Listings put the practical details first. Open one to see the address, phone number, website and a map.',
    ],
    values: [
      { title: 'Articles', description: 'Browse by category or search by keyword.', href: '/article', action: 'Read articles' },
      { title: 'Listings', description: 'Find a company and get in touch directly.', href: '/listing', action: 'See listings' },
      { title: 'Contact', description: 'Ask a question or report something that needs fixing.', href: '/contact', action: 'Write to us' },
    ],
  },
  contact: {
    eyebrow: 'We read every message',
    title: 'Get in',
    accent: 'touch.',
    description: 'Ask about an article, correct a business listing, or tell us about something that isn’t working.',
    formTitle: 'Send a message',
  },

  search: {
    metadata: {
      title: 'Search',
      description: 'Search posts, topics, categories, and content across the site.',
    },
    hero: {
      badge: 'Search articles and listings',
      title: 'Find what you',
      accent: 'need.',
      description: 'Search by topic, business name or category.',
      placeholder: 'Try “insulation” or “photography”',
    },
    resultsTitle: 'Latest posts',
  },
  create: {
    metadata: {
      title: 'Create',
      description: 'Create and submit new content for the site.',
    },
    locked: {
      badge: 'Creator access',
      title: 'Log in to write a post.',
      description: 'You need an account before you can draft an article or a business listing.',
    },
    hero: {
      badge: 'Publishing workspace',
      title: 'Draft a new post.',
      description: 'Pick a type, add the details and save. Drafts stay in this browser and are not published to the site.',
    },
    formTitle: 'Post details',
    submitLabel: 'Save draft',
    successTitle: 'Draft saved in this browser.',
  },
  auth: {
    login: {
      metadataDescription: 'Login page for this site.',
      badge: 'Member access',
      title: 'Welcome back.',
      description: 'Log in to pick up your drafts.',
      formTitle: 'Log in',
      submitLabel: 'Log in',
      noAccount: 'No account matched these details. Create an account first, then log in.',
      success: 'Login successful. Redirecting...',
      createCta: 'Create an account',
    },
    signup: {
      metadataDescription: 'Signup page for this site.',
      badge: 'Site access',
      title: 'Create an account.',
      description: 'Save drafts of articles and listings in this browser.',
      formTitle: 'Create account',
      submitLabel: 'Create account',
      passwordShort: 'Use at least 4 characters for the password.',
      success: 'Account created successfully. Redirecting...',
      loginCta: 'Log in',
    },
  },
  detailPages: {
    article: {
      relatedTitle: 'Related articles',
      fallbackTitle: 'Article details',
    },
    listing: {
      relatedTitle: 'Related listings',
      fallbackTitle: 'Listing details',
    },
    image: {
      relatedTitle: 'Related visuals',
      fallbackTitle: 'Image details',
    },
    profile: {
      relatedTitle: 'Suggested articles',
      fallbackDescription: 'Profile details will appear here once available.',
      visitButton: 'Visit Official Site',
    },
  },
} as const
