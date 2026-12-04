/*
  All site content lives here: authors, categories, newsletters and posts.
  Posts are typed data (no MDX). A post body is a list of blocks; the article
  page renders each block type with its own component (see components/Blocks).

  Inline text supports **bold**, `code` and [links](https://example.com).
*/

// ---------------------------------------------------------------------------
// Imagery. Swap these paths for your own photography (drop files in
// public/images). A cover can also be generated art: { art: n } picks one of
// the gradient compositions in components/Cover.tsx, no image file needed.
// ---------------------------------------------------------------------------
export const PHOTOS = {
  office: '/images/office.jpg',
  app: '/images/app.jpg',
  type: '/images/type.jpg',
  abstract: '/images/abstract.jpg',
  campaign: '/images/campaign.jpg',
  flow: '/images/flow.jpg',
  portrait: '/images/portrait.jpg',
  studio: '/images/studio.jpg',
  stillLife: '/images/still-life.jpg',
  desk: '/images/desk.jpg',
} as const

export type PhotoKey = keyof typeof PHOTOS
export type Cover = { photo: PhotoKey; alt: string } | { art: number; alt: string }

export const SITE = {
  name: 'ContentHub',
  wordmark: ['Content', 'Hub'] as const,
  tagline: 'Ideas, playbooks and data for modern marketing, sales and design teams.',
  /** Default share-card image (Open Graph / Twitter) for pages without a cover photo. */
  shareImage: '/images/office.jpg',
  nav: [
    { to: '/blog', label: 'Blog' },
    { to: '/newsletters', label: 'Newsletters' },
    { to: '/resources', label: 'Resources' },
    { to: '/podcasts', label: 'Podcasts' },
  ],
}

// ---------------------------------------------------------------------------
export type CategoryId = 'marketing' | 'sales' | 'ai' | 'design' | 'service'

export const CATEGORIES: { id: CategoryId; label: string; blurb: string }[] = [
  { id: 'marketing', label: 'Marketing', blurb: 'Plans, campaigns and brand work that compounds.' },
  { id: 'sales', label: 'Sales', blurb: 'Pipeline, outreach and closing, without the jargon.' },
  { id: 'ai', label: 'AI', blurb: 'How teams actually put AI to work, with data.' },
  { id: 'design', label: 'Design', blurb: 'UX, design systems and the craft behind good products.' },
  { id: 'service', label: 'Customer Service', blurb: 'Support, success and the moments customers remember.' },
]

export const categoryLabel = (id: CategoryId) => CATEGORIES.find((c) => c.id === id)?.label ?? id

// ---------------------------------------------------------------------------
export interface Author {
  id: string
  name: string
  role: string
  bio: string
  /** Avatar tint; avatars are initials unless `photo` is set. */
  tone: string
  photo?: PhotoKey
  links: { label: string; href: string }[]
}

export const AUTHORS: Author[] = [
  {
    id: 'jessica-martinez',
    name: 'Jessica Martinez',
    role: 'Chief Marketing Officer',
    bio: 'Jessica leads marketing at ContentHub and hosts the Loop podcast. She has spent fifteen years building brands that people actually talk about, and now spends most of her time on how humans and AI share the work.',
    tone: '#dbe8ff',
    photo: 'portrait',
    links: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com' },
      { label: 'X', href: 'https://x.com' },
    ],
  },
  {
    id: 'lipsa-das',
    name: 'Lipsa Das',
    role: 'Senior Content Strategist',
    bio: 'Lipsa writes about AI in marketing and runs our annual State of AI survey. Before ContentHub she built content programs for three B2B startups.',
    tone: '#ffe3d6',
    links: [{ label: 'LinkedIn', href: 'https://www.linkedin.com' }],
  },
  {
    id: 'jay-fuchs',
    name: 'Jay Fuchs',
    role: 'Sales Editor',
    bio: 'Jay covers sales strategy, outreach and the tools reps really use. He was a quota-carrying AE for six years and still remembers every lost deal.',
    tone: '#dff3e7',
    links: [{ label: 'LinkedIn', href: 'https://www.linkedin.com' }],
  },
  {
    id: 'rebecca-riserbato',
    name: 'Rebecca Riserbato',
    role: 'Marketing Writer',
    bio: 'Rebecca writes the plans, templates and checklists that marketers bookmark. She believes every good campaign starts on a single page.',
    tone: '#f1e3ff',
    links: [{ label: 'Website', href: 'https://example.com' }],
  },
  {
    id: 'diego-alamir',
    name: 'Diego Alamir',
    role: 'Customer Experience Lead',
    bio: 'Diego writes about service, support operations and customer journeys, and co-hosts the Frontline podcast with real support teams.',
    tone: '#fff1c9',
    links: [{ label: 'LinkedIn', href: 'https://www.linkedin.com' }],
  },
  {
    id: 'amy-rigby',
    name: 'Amy Rigby',
    role: 'Design Editor',
    bio: 'Amy is a product designer turned editor. She covers UX, design systems and the reviews that make interfaces better.',
    tone: '#d9f2f6',
    links: [
      { label: 'Dribbble', href: 'https://dribbble.com' },
      { label: 'Website', href: 'https://example.com' },
    ],
  },
]

export const authorById = (id: string) => AUTHORS.find((a) => a.id === id)

// ---------------------------------------------------------------------------
export interface Newsletter {
  id: string
  name: string
  cadence: string
  description: string
  readers: string
  tone: string
}

export const NEWSLETTERS: Newsletter[] = [
  { id: 'the-hub', name: 'The Hub', cadence: 'Weekly, Tuesdays', description: 'The five best things we published this week, plus one chart worth stealing.', readers: '412k readers', tone: '#0b6cf2' },
  { id: 'ai-in-practice', name: 'AI in Practice', cadence: 'Weekly, Thursdays', description: 'Real workflows from teams using AI at work. No hype, just prompts, tools and results.', readers: '186k readers', tone: '#7c3aed' },
  { id: 'pipeline', name: 'Pipeline', cadence: 'Every other Monday', description: 'Sales plays, email templates and the numbers behind them, from Jay Fuchs.', readers: '98k readers', tone: '#0f8a5f' },
  { id: 'the-crit', name: 'The Crit', cadence: 'Monthly', description: 'One product teardown a month, annotated by our design editor.', readers: '64k readers', tone: '#e2553b' },
]

// ---------------------------------------------------------------------------
export type Block =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'quote'; text: string; cite?: string }
  | { type: 'image'; cover: Cover; caption?: string }
  | { type: 'code'; lang: string; filename?: string; code: string }
  | { type: 'callout'; tone: 'info' | 'tip' | 'warning'; title: string; text: string }
  | { type: 'list'; ordered?: boolean; items: string[] }
  | { type: 'stat'; items: { value: string; label: string }[] }

export type Section = 'blog' | 'resources' | 'podcasts'

export interface Post {
  slug: string
  title: string
  dek: string
  category: CategoryId
  section: Section
  tags: string[]
  author: string
  /** ISO date (YYYY-MM-DD). */
  date: string
  cover: Cover
  /** Shown in the "Featured Posts" rail on the home page, in this order. */
  featured?: number
  /** The home page hero. Exactly one post should set this. */
  hero?: boolean
  /** Podcasts only. */
  duration?: string
  body: Block[]
}

// Small helpers so each post reads like an outline.
const p = (text: string): Block => ({ type: 'p', text })
const h2 = (text: string): Block => ({ type: 'h2', text })
const h3 = (text: string): Block => ({ type: 'h3', text })
const quote = (text: string, cite?: string): Block => ({ type: 'quote', text, cite })
const list = (items: string[], ordered = false): Block => ({ type: 'list', items, ordered })
const callout = (tone: 'info' | 'tip' | 'warning', title: string, text: string): Block => ({ type: 'callout', tone, title, text })
const image = (cover: Cover, caption?: string): Block => ({ type: 'image', cover, caption })
const code = (lang: string, src: string, filename?: string): Block => ({ type: 'code', lang, code: src.trim(), filename })

export const POSTS: Post[] = [
  {
    slug: 'future-of-marketing-humans-with-ai',
    title: "The future of marketing isn't humans vs. AI — it's humans with AI",
    dek: 'Content Hub CMO breaks down the new Loop playbook for integrating AI into your marketing strategy without losing the human touch.',
    category: 'ai',
    section: 'blog',
    tags: ['AI', 'Strategy', 'Leadership', 'Loop'],
    author: 'jessica-martinez',
    date: '2026-02-15',
    cover: { photo: 'office', alt: 'A bright, open office lobby with a long reception desk' },
    hero: true,
    body: [
      p('Every marketing team I talk to is asking the same question this year: **what should AI do, and what should we keep doing ourselves?** After eighteen months of running our own team on what we call the Loop, I think the question is framed wrong. It is not a split of tasks. It is a split of judgment.'),
      p('Below is the playbook we use internally, the numbers behind it, and the places it went wrong before it went right.'),
      { type: 'stat', items: [{ value: '64%', label: 'of marketers use AI weekly' }, { value: '3.1x', label: 'more drafts per writer' }, { value: '-22%', label: 'time to first publish' }] },
      h2('Why "humans vs. AI" is the wrong fight'),
      p('The early debate assumed AI would replace roles. What we actually saw was AI replacing **steps**: the blank page, the first outline, the tenth subject-line variant. The roles stayed. The work inside them moved up a level, toward choosing, editing and deciding.'),
      quote('AI is very good at producing options. Marketing has always been the job of choosing between them.', 'Jessica Martinez'),
      p('That reframing matters because it changes what you hire for, what you measure and where you put your review time.'),
      h2('The Loop: our four-step playbook'),
      p('The Loop is deliberately simple. Each piece of work goes around it at least once, and every step has a named human owner.'),
      list(['**Frame**: a person writes the brief, the audience and the one thing it must say.', '**Generate**: AI produces drafts, angles and variants against that brief.', '**Judge**: a person picks, cuts and rewrites, with the brand voice guide open.', '**Learn**: results go back into the brief template and the prompt library.'], true),
      image({ photo: 'studio', alt: 'A calm studio corner with a bench and a lamp' }, 'We keep the "Judge" step in a quiet room. Literally: our editors block two focus hours a day.'),
      h3('Frame: the brief is the product'),
      p('Most bad AI output is a bad brief in disguise. Our brief template is one page and has a field we call **"what a competitor would never say"**. It is the single most useful line for getting distinctive output.'),
      h3('Generate: automate the boring parts'),
      p('We run generation through a small script so every draft carries the brief, the voice guide and the audience in the same order. Here is the core of it:'),
      code('ts', `
type Brief = { audience: string; promise: string; neverSay: string }

export function buildPrompt(brief: Brief, voice: string) {
  return [
    \`You write for \${brief.audience}.\`,
    \`The one thing this piece must say: \${brief.promise}\`,
    \`Never say anything like: \${brief.neverSay}\`,
    \`Voice guide:\\n\${voice}\`,
    'Give three distinct angles, then a draft of the strongest one.',
  ].join('\\n\\n')
}`, 'loop/prompt.ts'),
      callout('tip', 'Keep prompts in version control', 'Treat your prompt library like code: review changes, keep history, and note which version produced which campaign. It makes the Learn step possible.'),
      h3('Judge: where the human touch lives'),
      p('This is where we spend the time we saved. An editor reads every draft aloud, cuts at least a third, and adds one thing only we could know: a customer story, a number from our own data, an opinion.'),
      h2('What changed for our team'),
      p('Output went up, but that was never the goal. The more interesting change was **where** time went: briefing doubled, editing went up by half, and first drafting nearly disappeared.'),
      callout('warning', 'Watch for sameness', 'If every team uses the same models with the same prompts, every blog post starts to sound alike. Your data, your customers and your opinions are the only moat left.'),
      h2('How to start next week'),
      list(['Pick one recurring piece of content, not a whole channel.', 'Write a one-page brief template with a "never say" field.', 'Name an owner for each of the four Loop steps.', 'Review results after four weeks and update the template.']),
      p('Humans with AI is not a slogan for us. It is a calendar, a template and a set of owners. Start small, keep the judgment human, and let the machines do the typing.'),
    ],
  },
  {
    slug: 'marketers-using-ai-generated-content',
    title: "Here's how (and why) marketers are using AI-generated content [new data & tips]",
    dek: 'We surveyed 1,350 marketers about where AI-generated content works, where it flops, and how they edit it.',
    category: 'ai',
    section: 'blog',
    tags: ['AI', 'Content', 'Research'],
    author: 'lipsa-das',
    date: '2026-01-21',
    cover: { photo: 'abstract', alt: 'Soft translucent shapes in mint, peach and lilac' },
    featured: 1,
    body: compose({
      intro: 'AI-generated content went from experiment to default in about a year. Our new survey of 1,350 marketers shows who is using it, for what, and how much of it survives the edit.',
      stats: [{ value: '1,350', label: 'marketers surveyed' }, { value: '71%', label: 'edit every AI draft' }, { value: '9 in 10', label: 'use it for ideation' }],
      sections: [
        ['Where AI content works best', 'Ideation, outlines and repurposing came out on top. Respondents were far less happy with AI for thought leadership or anything that needed a point of view.'],
        ['How marketers edit AI drafts', 'The most common edits were cutting length, adding examples from their own customers, and rewriting the opening paragraph entirely.'],
        ['Tips from the top performers', 'Teams that reported the best results had one thing in common: a written brief and a voice guide attached to every prompt.'],
      ],
      quote: ['The draft is free now. The edit is where the value is.', 'Survey respondent, B2B SaaS'],
      callout: ['info', 'About the data', 'Survey fielded December 2025 to marketers in North America and Europe. Margin of error is plus or minus 3 points.'],
      image: { photo: 'flow', alt: 'Dark swirling ribbons of violet and teal' },
    }),
  },
  {
    slug: 'how-to-create-a-sales-plan',
    title: 'Want to Create a Sales Plan? Let Me Show You How [+ 10 Sales Plan Examples]',
    dek: 'A sales plan is a map from where your pipeline is to where it needs to be. Here is how to build one, with ten real examples.',
    category: 'sales',
    section: 'blog',
    tags: ['Sales', 'Planning', 'Templates'],
    author: 'jay-fuchs',
    date: '2025-12-25',
    cover: { photo: 'stillLife', alt: 'Ceramic pitcher and cups in warm morning light' },
    featured: 2,
    body: compose({
      intro: 'A good sales plan fits on two pages and answers three questions: what are we selling, to whom, and how will we know it is working? Everything else is detail.',
      sections: [
        ['What goes into a sales plan', 'Targets, territories, ideal customer profile, the motion (inbound, outbound, partner) and the handful of metrics you will review every week.'],
        ['How to build yours in a week', 'Start with last year\'s numbers, set targets bottom-up from rep capacity, then pressure-test them against pipeline coverage.'],
        ['10 sales plan examples', 'From a 30-60-90 plan for a new rep to a full territory plan, the examples below are annotated with what each one gets right.'],
      ],
      list: ['30-60-90 day plan', 'Territory plan', 'Account-based plan', 'New product launch plan', 'Partner channel plan'],
      callout: ['tip', 'Coverage rule of thumb', 'Aim for 3x pipeline coverage on next quarter\'s target. Less than 2x is a planning problem, not a closing problem.'],
      code: ['txt', 'Coverage = open pipeline for the quarter / quarterly target\nExample: $3.6M / $1.2M = 3.0x'],
    }),
  },
  {
    slug: 'outstanding-marketing-plan',
    title: '6 Steps to Create an Outstanding Marketing Plan [Free Templates]',
    dek: 'Six steps, one page each, and the templates we use to plan a year of marketing.',
    category: 'marketing',
    section: 'blog',
    tags: ['Marketing', 'Planning', 'Templates'],
    author: 'rebecca-riserbato',
    date: '2025-11-23',
    cover: { photo: 'studio', alt: 'A sunlit room with a wooden bench and a lamp' },
    featured: 3,
    body: compose({
      intro: 'A marketing plan is not a deck. It is a decision record: the goals you chose, the audiences you will focus on, and the bets you are not making this year.',
      sections: [
        ['Step 1: Start with the business goal', 'Every marketing goal should trace back to one business number. If it cannot, cut it.'],
        ['Step 2: Pick your audiences', 'Two primary audiences is plenty. Write a paragraph about each one in their own words.'],
        ['Step 3: Choose your channels', 'Pick channels you can do well for a full year rather than everything at once.'],
        ['Steps 4 to 6: Budget, calendar, measurement', 'Allocate budget by bet, put the big moments on a calendar first, and agree the three metrics that matter before anything launches.'],
      ],
      list: ['Goal tree template', 'Audience one-pager', 'Channel scorecard', 'Annual calendar'],
      quote: ['A plan is a list of things you will not do.'],
      callout: ['info', 'Free templates', 'Every template in this post is available as a copyable doc from the Resources page.'],
    }),
  },
  {
    slug: 'customer-journey-map',
    title: 'What is a customer journey map? The complete overview [examples + templates]',
    dek: 'A customer journey map shows every step a customer takes with you, and how they feel at each one.',
    category: 'service',
    section: 'blog',
    tags: ['Customer Service', 'Research', 'Templates'],
    author: 'diego-alamir',
    date: '2025-10-09',
    cover: { photo: 'flow', alt: 'Flowing dark ribbons of color' },
    featured: 4,
    body: compose({
      intro: 'Journey maps are the fastest way to get a whole company looking at the same customer. Done well, they replace a dozen opinion-driven meetings.',
      sections: [
        ['What a journey map includes', 'Stages, customer actions, touchpoints, thoughts and feelings, and the opportunities you see at each step.'],
        ['Types of journey maps', 'Current state, future state, day-in-the-life and service blueprints each answer a different question.'],
        ['How to make one in an afternoon', 'Pull five real support tickets and five sales calls, then map what actually happened, not what should have.'],
      ],
      list: ['Awareness', 'Consideration', 'Purchase', 'Onboarding', 'Renewal'],
      callout: ['tip', 'Use real quotes', 'Put customer quotes directly on the map. They end arguments faster than any chart.'],
      image: { art: 2, alt: 'Abstract journey line art' },
    }),
  },
  {
    slug: 'ux-design-examples',
    title: '20 UX Design Examples Hand-Picked by Experts [With Analysis]',
    dek: 'Twenty interfaces that get the details right, with notes on why each one works.',
    category: 'design',
    section: 'blog',
    tags: ['Design', 'UX', 'Inspiration'],
    author: 'amy-rigby',
    date: '2025-09-07',
    cover: { photo: 'app', alt: 'Two phones showing a dark mobile app interface' },
    featured: 5,
    body: compose({
      intro: 'Good UX is mostly invisible. These twenty examples are worth a closer look because each one solves a hard problem quietly.',
      sections: [
        ['What makes good UX', 'Clarity, feedback, forgiveness and speed. Every example below nails at least two.'],
        ['Onboarding done right', 'The best onboarding flows ask for one thing at a time and show value before asking for anything.'],
        ['Empty states and errors', 'An empty state is a first impression. The best ones teach the product in a single sentence.'],
      ],
      code: ['css', '/* A press state that feels physical */\n.button:active {\n  transform: translateY(1px) scale(0.98);\n}'],
      quote: ['The best interface is the one you stop noticing.', 'Amy Rigby'],
      callout: ['info', 'How we picked', 'Each example was nominated by at least two designers on our panel and tested on a real device.'],
    }),
  },
  {
    slug: 'brand-voice-guide',
    title: 'How to write a brand voice guide your whole team will actually use',
    dek: 'Most voice guides are adjectives in a PDF. Here is how to write one with examples, guardrails and a one-line test.',
    category: 'marketing',
    section: 'blog',
    tags: ['Marketing', 'Brand', 'Writing'],
    author: 'rebecca-riserbato',
    date: '2026-02-03',
    cover: { photo: 'type', alt: 'Close-up of large letterpress type' },
    body: compose({
      intro: '"Friendly but professional" describes every brand on earth. A useful voice guide shows, rather than tells, and gives people a test they can run in ten seconds.',
      sections: [
        ['Start with three contrasts', 'Write your voice as "this, not that" pairs: confident, not cocky; plain, not plain-boring.'],
        ['Show before and after', 'For each contrast, rewrite one real sentence from your site. Examples teach faster than rules.'],
        ['Add it to every brief', 'A voice guide no one opens is decoration. Attach it to briefs and prompts by default.'],
      ],
      list: ['Three contrasts', 'Ten before-and-after rewrites', 'Words we never use', 'A one-line test'],
      callout: ['tip', 'The one-line test', 'Could a competitor publish this sentence unchanged? If yes, rewrite it.'],
    }),
  },
  {
    slug: 'cold-email-templates',
    title: '17 cold email templates that get replies in 2026',
    dek: 'Short, specific and easy to answer. Copy these templates and adapt them to your market.',
    category: 'sales',
    section: 'resources',
    tags: ['Sales', 'Email', 'Templates'],
    author: 'jay-fuchs',
    date: '2026-01-30',
    cover: { photo: 'desk', alt: 'A side table with a lamp and a vase' },
    body: compose({
      intro: 'The cold emails that work in 2026 look a lot like the ones that worked in 2016: short, about the reader, and ending with a question that is easy to answer.',
      sections: [
        ['The anatomy of a reply-worthy email', 'One line of relevance, one line of value, one line of ask. Anything else is optional.'],
        ['Templates by situation', 'Trigger events, referrals, breakup emails and follow-ups each get their own template below.'],
      ],
      code: ['txt', 'Subject: {company} + {your company}\n\nHi {first_name},\n\nSaw {trigger}. Teams like {peer} used us to {outcome}.\n\nWorth a 15-minute look next week?'],
      callout: ['warning', 'Personalize the first line', 'A merge field is not personalization. Reference something only this reader would recognize.'],
    }),
  },
  {
    slug: 'design-systems-at-scale',
    title: 'Design systems at scale: what we learned shipping 400 components',
    dek: 'Tokens, governance and the boring decisions that kept a design system alive across twelve product teams.',
    category: 'design',
    section: 'blog',
    tags: ['Design', 'Design Systems', 'UX'],
    author: 'amy-rigby',
    date: '2026-01-12',
    cover: { art: 1, alt: 'Abstract grid of colored tiles' },
    body: compose({
      intro: 'A design system is a product with internal customers. Treat it like one, with a roadmap, support and releases, and it will outlive the team that built it.',
      sections: [
        ['Start with tokens', 'Color, type, spacing and radius as named tokens let you change a brand in an afternoon.'],
        ['Governance without bureaucracy', 'One weekly review, a public backlog, and a rule that anyone can propose a component.'],
        ['Measuring adoption', 'Track the percent of screens built from system components. Ours went from 31% to 84% in a year.'],
      ],
      code: ['css', '@theme {\n  --color-accent: #0b6cf2;\n  --radius-card: 12px;\n  --font-sans: "Plus Jakarta Sans", sans-serif;\n}', 'tokens.css'],
      stats: [{ value: '400', label: 'components' }, { value: '12', label: 'product teams' }, { value: '84%', label: 'screens on-system' }],
    }),
  },
  {
    slug: 'prompt-library-for-marketers',
    title: 'The marketer\'s prompt library: 50 prompts for briefs, drafts and edits',
    dek: 'A free, copyable library of the prompts our team uses every week, organized by task.',
    category: 'ai',
    section: 'resources',
    tags: ['AI', 'Templates', 'Content'],
    author: 'lipsa-das',
    date: '2026-02-10',
    cover: { art: 3, alt: 'Abstract gradient waves' },
    body: compose({
      intro: 'Prompts are templates. These fifty are organized by task and written to be pasted next to your own brief and voice guide.',
      sections: [
        ['Briefing prompts', 'Turn a messy request into a one-page brief with audience, promise and constraints.'],
        ['Drafting prompts', 'Generate angles first, then a draft of the strongest angle only.'],
        ['Editing prompts', 'Cut by a third, find the cliches, and check every claim has a source.'],
      ],
      code: ['txt', 'Act as an editor. Cut this draft by 30% without losing any facts.\nList every sentence that a competitor could also publish.'],
      callout: ['tip', 'Pair with a voice guide', 'Every prompt in this library assumes you paste your voice guide below it.'],
    }),
  },
  {
    slug: 'loop-podcast-human-touch',
    title: 'Loop Ep. 42: Keeping the human touch in an AI-first team',
    dek: 'Jessica Martinez talks with three content leads about what they stopped doing, and what they never will.',
    category: 'ai',
    section: 'podcasts',
    tags: ['AI', 'Loop', 'Leadership'],
    author: 'jessica-martinez',
    date: '2026-02-12',
    duration: '48 min',
    cover: { photo: 'campaign', alt: 'An orange jacket against a green wall' },
    body: compose({
      intro: 'In this episode of Loop, three content leads share the tasks they handed to AI, the ones they took back, and how their teams measure quality now.',
      sections: [
        ['In this episode', 'Why briefs got longer, why drafts got shorter, and the one review step every guest refuses to automate.'],
        ['Show notes', 'Links to the brief template, the voice guide example and the survey mentioned in the episode.'],
      ],
      list: ['00:00 Intro', '04:12 What we stopped doing', '17:40 The review step', '31:05 Measuring quality', '44:20 Listener questions'],
      quote: ['We automated the typing, not the thinking.', 'Guest, Loop Ep. 42'],
    }),
  },
  {
    slug: 'support-is-the-new-marketing',
    title: 'Frontline Ep. 18: Support is the new marketing',
    dek: 'Diego Alamir on why the best brand moments now happen in the support queue.',
    category: 'service',
    section: 'podcasts',
    tags: ['Customer Service', 'Brand'],
    author: 'diego-alamir',
    date: '2026-01-08',
    duration: '36 min',
    cover: { photo: 'portrait', alt: 'A person facing a wall lit by a beam of sunlight' },
    body: compose({
      intro: 'Customers remember how a problem was solved far longer than they remember an ad. Diego and guests on turning support into your most trusted channel.',
      sections: [
        ['In this episode', 'Response time vs. resolution, writing replies people share, and how to feed support insight back to marketing.'],
      ],
      list: ['00:00 Intro', '06:30 The shareable reply', '19:15 Support data for marketers', '30:10 Wrap-up'],
    }),
  },
  {
    slug: 'campaign-launch-checklist',
    title: 'The campaign launch checklist: 32 things to check before you hit publish',
    dek: 'A printable, copyable checklist for launch week, from tracking links to the apology email you hope not to send.',
    category: 'marketing',
    section: 'resources',
    tags: ['Marketing', 'Templates', 'Planning'],
    author: 'rebecca-riserbato',
    date: '2025-12-02',
    cover: { photo: 'campaign', alt: 'A bright orange jacket hanging on a green wall' },
    body: compose({
      intro: 'Launches fail on small things: a broken link, a missing UTM, an image that crops badly on mobile. This checklist catches them.',
      sections: [
        ['Two weeks out', 'Final copy approved, assets in every size, tracking plan agreed.'],
        ['Launch day', 'Links tested on mobile, sends scheduled, someone named on call for replies.'],
        ['The week after', 'Results shared, lessons written down, next brief updated.'],
      ],
      list: ['Every link has UTMs', 'Every image has alt text', 'Mobile previews checked', 'Owner named for replies'],
      callout: ['warning', 'Have a rollback plan', 'Write the correction email before launch. You will be calmer if you never need it.'],
    }),
  },
  {
    slug: 'service-metrics-that-matter',
    title: 'The 7 customer service metrics that actually predict churn',
    dek: 'CSAT is not enough. These seven metrics, tracked weekly, tell you who is about to leave.',
    category: 'service',
    section: 'blog',
    tags: ['Customer Service', 'Research', 'Metrics'],
    author: 'diego-alamir',
    date: '2026-01-26',
    cover: { art: 4, alt: 'Abstract chart-like composition' },
    body: compose({
      intro: 'We looked at two years of support data across 140 companies to find which metrics move before a customer churns.',
      stats: [{ value: '140', label: 'companies' }, { value: '2 yrs', label: 'of ticket data' }, { value: '7', label: 'leading metrics' }],
      sections: [
        ['Repeat contact rate', 'Customers who contact support twice about the same issue churn at nearly three times the base rate.'],
        ['Time to resolution, not response', 'Fast first replies matter less than closing the loop.'],
        ['Silent accounts', 'A sudden drop in tickets from an active account is often a warning, not a win.'],
      ],
      callout: ['info', 'Methodology', 'Churn defined as non-renewal within 90 days of contract end. Metrics measured in the 60 days prior.'],
    }),
  },
]

// Builds a rich body from an outline, so every post has headings, a table of
// contents and a mix of block types without hand-writing each one.
function compose(o: {
  intro: string
  sections: [string, string][]
  stats?: { value: string; label: string }[]
  list?: string[]
  quote?: [string, string?]
  callout?: ['info' | 'tip' | 'warning', string, string]
  code?: [string, string, string?]
  image?: Cover
}): Block[] {
  const out: Block[] = [p(o.intro)]
  if (o.stats) out.push({ type: 'stat', items: o.stats })
  o.sections.forEach(([heading, text], i) => {
    out.push(h2(heading), p(text))
    if (i === 0) {
      out.push(p('Below we break it down with examples you can copy, and the mistakes we see most often when teams try this for the first time.'))
      if (o.quote) out.push(quote(o.quote[0], o.quote[1]))
    }
    if (i === 1) {
      if (o.list) out.push(list(o.list))
      if (o.image) out.push(image(o.image, o.image.alt))
    }
    if (i === o.sections.length - 1) {
      if (o.code) out.push(code(o.code[0], o.code[1], o.code[2]))
      if (o.callout) out.push(callout(...o.callout))
    }
  })
  if (o.sections.length === 1 && o.list) out.push(list(o.list))
  out.push(h2('The takeaway'), p('Start small, measure honestly, and write down what you learn so the next attempt starts further ahead. If this was useful, our weekly newsletter sends one more like it every Tuesday.'))
  return out
}

// ---------------------------------------------------------------------------
// Queries
// ---------------------------------------------------------------------------
export const byDateDesc = (a: Post, b: Post) => b.date.localeCompare(a.date)
export const postBySlug = (slug: string) => POSTS.find((x) => x.slug === slug)
export const heroPost = () => POSTS.find((x) => x.hero) ?? [...POSTS].sort(byDateDesc)[0]
export const featuredPosts = () => POSTS.filter((x) => x.featured).sort((a, b) => (a.featured ?? 0) - (b.featured ?? 0))
export const allTags = () => [...new Set(POSTS.flatMap((x) => x.tags))].sort()

export function relatedPosts(post: Post, n = 3): Post[] {
  return POSTS.filter((x) => x.slug !== post.slug)
    .map((x) => ({ x, score: (x.category === post.category ? 2 : 0) + x.tags.filter((t) => post.tags.includes(t)).length }))
    .sort((a, b) => b.score - a.score || byDateDesc(a.x, b.x))
    .slice(0, n)
    .map((r) => r.x)
}

export function readMinutes(post: Post): number {
  const words = post.body
    .map((b) => ('text' in b ? b.text : b.type === 'list' ? b.items.join(' ') : b.type === 'code' ? b.code : ''))
    .join(' ')
    .split(/\s+/).length
  return Math.max(3, Math.round(words / 220) + 2)
}

/** Ids for h2/h3 headings, shared by the article renderer and the table of contents. */
export const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

export const tagSlug = (tag: string) => slugify(tag)
export const tagFromSlug = (slug: string) => allTags().find((t) => tagSlug(t) === slug)
export const categoryById = (id: string) => CATEGORIES.find((c) => c.id === id)
export const postsInCategory = (id: CategoryId) => POSTS.filter((x) => x.category === id).sort(byDateDesc)
export const postsWithTag = (tag: string) => POSTS.filter((x) => x.tags.includes(tag)).sort(byDateDesc)
export const topicHref = (id: CategoryId) => `/topics/${id}`
export const tagHref = (tag: string) => `/tags/${tagSlug(tag)}`

/** Absolute image path for a post's share card: its photo, or the site default. */
export const shareImageFor = (post: Post) => ('photo' in post.cover ? PHOTOS[post.cover.photo] : SITE.shareImage)

// ---------------------------------------------------------------------------
// Pagination. Listings show PAGE_SIZE items and keep ?page= in the URL.
// ---------------------------------------------------------------------------
export const PAGE_SIZE = 6

export function paginate<T>(items: T[], page: number, size = PAGE_SIZE) {
  const pageCount = Math.max(1, Math.ceil(items.length / size))
  const current = Math.min(Math.max(1, page || 1), pageCount)
  return { items: items.slice((current - 1) * size, current * size), page: current, pageCount, total: items.length }
}

// ---------------------------------------------------------------------------
// Resources: downloadable templates and guides. Downloads are gated by a
// short form that POSTs to the Worker (/api/resources/:id/download), which
// returns a short-lived link to the file route (/api/resources/:id/file).
// The files themselves are generated by the Worker from `outline`; point
// `file` at real files in public/ or R2 when you have them.
// ---------------------------------------------------------------------------
export type ResourceType = 'template' | 'guide' | 'checklist' | 'ebook' | 'toolkit'

export const RESOURCE_TYPES: { id: ResourceType; label: string; plural: string }[] = [
  { id: 'template', label: 'Template', plural: 'Templates' },
  { id: 'guide', label: 'Guide', plural: 'Guides' },
  { id: 'checklist', label: 'Checklist', plural: 'Checklists' },
  { id: 'ebook', label: 'Ebook', plural: 'Ebooks' },
  { id: 'toolkit', label: 'Toolkit', plural: 'Toolkits' },
]

export interface Resource {
  id: string
  title: string
  description: string
  type: ResourceType
  category: CategoryId
  /** What the reader gets, e.g. "Google Sheets" or "PDF, 24 pages". */
  format: string
  /** Downloaded file name and type. */
  file: { name: string; mime: string }
  cover: Cover
  downloads: number
  date: string
  isNew?: boolean
  /** Lines the Worker writes into the generated file. */
  outline: string[]
  /** An article that walks through it. */
  post?: string
}

export const RESOURCES: Resource[] = [
  {
    id: 'marketing-plan-template',
    title: 'Marketing plan template',
    description: 'The one-page plan from our marketing plan guide: goals, audience, channels, budget and a 90-day calendar.',
    type: 'template',
    category: 'marketing',
    format: 'CSV sample',
    file: { name: 'marketing-plan-template.csv', mime: 'text/csv' },
    cover: { art: 2, alt: 'Abstract path connecting four milestones' },
    downloads: 48210,
    date: '2026-02-11',
    isNew: true,
    outline: ['Section,Owner,Due,Status', 'Goals,,,', 'Audience,,,', 'Channels,,,', 'Budget,,,', '90-day calendar,,,'],
    post: 'outstanding-marketing-plan',
  },
  {
    id: 'sales-plan-kit',
    title: 'Sales plan kit with 10 examples',
    description: 'Territory, quota and pipeline worksheets plus ten annotated sales plans from real teams.',
    type: 'toolkit',
    category: 'sales',
    format: 'Markdown sample',
    file: { name: 'sales-plan-kit.md', mime: 'text/markdown' },
    cover: { photo: 'desk', alt: 'A tidy desk with a lamp' },
    downloads: 31877,
    date: '2026-01-04',
    outline: ['Territory worksheet', 'Quota calculator', 'Pipeline coverage model', 'Ten annotated example plans'],
    post: 'how-to-create-a-sales-plan',
  },
  {
    id: 'ai-content-playbook',
    title: 'The AI content playbook',
    description: 'How 1,350 marketers use AI for briefs, drafts and edits, with the review steps they refuse to skip.',
    type: 'ebook',
    category: 'ai',
    format: 'Markdown sample',
    file: { name: 'ai-content-playbook.md', mime: 'text/markdown' },
    cover: { art: 3, alt: 'Abstract gradient waves' },
    downloads: 62034,
    date: '2026-02-14',
    isNew: true,
    outline: ['Chapter 1: Where AI helps, and where it hurts', 'Chapter 2: Briefs that produce good drafts', 'Chapter 3: The human review step', 'Chapter 4: Measuring quality'],
    post: 'marketers-using-ai-generated-content',
  },
  {
    id: 'campaign-launch-checklist',
    title: 'Campaign launch checklist',
    description: '32 checks for launch week, from UTMs to the correction email you hope never to send.',
    type: 'checklist',
    category: 'marketing',
    format: 'Markdown sample',
    file: { name: 'campaign-launch-checklist.md', mime: 'text/markdown' },
    cover: { photo: 'campaign', alt: 'A bright orange jacket on a green wall' },
    downloads: 22950,
    date: '2025-12-02',
    outline: ['[ ] Every link has UTMs', '[ ] Every image has alt text', '[ ] Mobile previews checked', '[ ] Owner named for replies'],
    post: 'campaign-launch-checklist',
  },
  {
    id: 'customer-journey-map',
    title: 'Customer journey map template',
    description: 'Map stages, touchpoints, emotions and owners on one canvas. Includes a filled-in B2B example.',
    type: 'template',
    category: 'service',
    format: 'CSV sample',
    file: { name: 'customer-journey-map.csv', mime: 'text/csv' },
    cover: { art: 4, alt: 'Abstract chart-like composition' },
    downloads: 27412,
    date: '2025-10-09',
    outline: ['Stage,Touchpoint,Customer goal,Emotion,Owner', 'Aware,,,,', 'Consider,,,,', 'Buy,,,,', 'Use,,,,', 'Advocate,,,,'],
    post: 'customer-journey-map',
  },
  {
    id: 'brand-voice-workbook',
    title: 'Brand voice workbook',
    description: 'Three contrasts, ten rewrites and a list of words you never use. Fill it in with your team in an hour.',
    type: 'guide',
    category: 'marketing',
    format: 'Markdown sample',
    file: { name: 'brand-voice-workbook.md', mime: 'text/markdown' },
    cover: { photo: 'type', alt: 'Close-up of printed type' },
    downloads: 15308,
    date: '2026-02-03',
    outline: ['We are ___, not ___ (x3)', 'Ten before-and-after rewrites', 'Words we never use', 'The one-line test'],
    post: 'brand-voice-guide',
  },
  {
    id: 'cold-email-swipe-file',
    title: '17 cold email templates',
    description: 'Short, specific openers for trigger events, referrals, follow-ups and the breakup email.',
    type: 'template',
    category: 'sales',
    format: 'Markdown sample',
    file: { name: 'cold-email-templates.md', mime: 'text/markdown' },
    cover: { art: 1, alt: 'Abstract grid of colored tiles' },
    downloads: 40116,
    date: '2026-01-30',
    outline: ['Subject: {company} + {your company}', 'Hi {first_name}, saw {trigger}.', 'Worth a 15-minute look next week?'],
    post: 'cold-email-templates',
  },
  {
    id: 'ux-review-checklist',
    title: 'UX review checklist',
    description: 'The 40 questions our design editor asks in every product crit, grouped by flow.',
    type: 'checklist',
    category: 'design',
    format: 'Markdown sample',
    file: { name: 'ux-review-checklist.md', mime: 'text/markdown' },
    cover: { photo: 'app', alt: 'A phone showing an app interface' },
    downloads: 12044,
    date: '2025-09-07',
    outline: ['[ ] Can a new user finish the main task without help?', '[ ] Is every error recoverable?', '[ ] Does it work with a keyboard alone?'],
    post: 'ux-design-examples',
  },
  {
    id: 'design-tokens-starter',
    title: 'Design tokens starter kit',
    description: 'Color, type, spacing and radius tokens with a naming guide, ready to paste into CSS or Figma.',
    type: 'toolkit',
    category: 'design',
    format: 'CSS sample',
    file: { name: 'tokens.css', mime: 'text/css' },
    cover: { art: 5, alt: 'Abstract grid composition in rose tones' },
    downloads: 9821,
    date: '2026-01-12',
    outline: [':root {', '  --color-accent: #0b6cf2;', '  --radius-card: 12px;', '  --space-4: 16px;', '}'],
    post: 'design-systems-at-scale',
  },
  {
    id: 'churn-metrics-dashboard',
    title: 'Churn early-warning dashboard',
    description: 'The seven leading service metrics in one sheet, with weekly targets and a churn-risk score.',
    type: 'template',
    category: 'service',
    format: 'CSV sample',
    file: { name: 'churn-dashboard.csv', mime: 'text/csv' },
    cover: { art: 4, alt: 'Abstract bar chart' },
    downloads: 7310,
    date: '2026-01-26',
    outline: ['Metric,This week,Target,Trend', 'Repeat contact rate,,,', 'Time to resolution,,,', 'Silent accounts,,,'],
    post: 'service-metrics-that-matter',
  },
  {
    id: 'state-of-ai-2026',
    title: 'State of AI in marketing 2026',
    description: 'The full survey report: adoption, budgets, team structure and the tasks marketers took back from AI.',
    type: 'ebook',
    category: 'ai',
    format: 'Markdown sample',
    file: { name: 'state-of-ai-2026.md', mime: 'text/markdown' },
    cover: { photo: 'abstract', alt: 'Abstract colored shapes' },
    downloads: 54980,
    date: '2026-01-21',
    outline: ['Key findings', 'Adoption by team size', 'Budgets', 'What marketers took back from AI'],
  },
  {
    id: 'prompt-library',
    title: 'Marketer\'s prompt library',
    description: 'Fifty prompts for briefs, drafts and edits, organized by task and written to sit next to your voice guide.',
    type: 'guide',
    category: 'ai',
    format: 'Markdown sample',
    file: { name: 'prompt-library.md', mime: 'text/markdown' },
    cover: { art: 3, alt: 'Abstract gradient lines' },
    downloads: 36702,
    date: '2026-02-10',
    outline: ['Briefing prompts', 'Drafting prompts', 'Editing prompts'],
    post: 'prompt-library-for-marketers',
  },
]

export const resourceById = (id: string) => RESOURCES.find((r) => r.id === id)
export const resourceTypeLabel = (t: ResourceType) => RESOURCE_TYPES.find((x) => x.id === t)?.label ?? t

// ---------------------------------------------------------------------------
// Podcasts: shows and their episodes. An episode can link to a show-notes
// post (`post`). Set `audio` to an MP3 URL when you have real audio.
// ---------------------------------------------------------------------------
export interface Show {
  id: string
  name: string
  tagline: string
  description: string
  hosts: string[]
  cadence: string
  cover: Cover
  /** Listen-on links (replace with your show's real URLs). */
  links: { label: string; href: string }[]
}

export const SHOWS: Show[] = [
  {
    id: 'loop',
    name: 'Loop',
    tagline: 'Humans and AI, working it out together.',
    description: 'Jessica Martinez talks with marketers, writers and operators about what changes when AI joins the team, and what never should.',
    hosts: ['jessica-martinez', 'lipsa-das'],
    cadence: 'Every other Wednesday',
    cover: { photo: 'campaign', alt: 'An orange jacket against a green wall' },
    links: [
      { label: 'Apple Podcasts', href: 'https://podcasts.apple.com' },
      { label: 'Spotify', href: 'https://open.spotify.com' },
    ],
  },
  {
    id: 'frontline',
    name: 'Frontline',
    tagline: 'Stories from the support queue.',
    description: 'Diego Alamir and real support teams on the moments customers remember, and how to make more of them.',
    hosts: ['diego-alamir'],
    cadence: 'Monthly',
    cover: { photo: 'portrait', alt: 'A person facing a wall lit by a beam of sunlight' },
    links: [
      { label: 'Apple Podcasts', href: 'https://podcasts.apple.com' },
      { label: 'Spotify', href: 'https://open.spotify.com' },
    ],
  },
]

export interface Episode {
  id: string
  show: string
  number: number
  title: string
  description: string
  date: string
  minutes: number
  post?: string
  audio?: string
}

const ep = (show: string, number: number, title: string, date: string, minutes: number, description: string, post?: string): Episode => ({
  id: `${show}-${number}`,
  show,
  number,
  title,
  date,
  minutes,
  description,
  post,
})

export const EPISODES: Episode[] = [
  ep('loop', 42, 'Keeping the human touch in an AI-first team', '2026-02-12', 48, 'Three content leads on the tasks they handed to AI, the ones they took back, and how they measure quality now.', 'loop-podcast-human-touch'),
  ep('loop', 41, 'Briefs got longer, drafts got shorter', '2026-01-29', 41, 'Why the best AI-assisted teams spend more time on the brief than on the draft.'),
  ep('loop', 40, 'The 2026 State of AI survey, unpacked', '2026-01-15', 52, 'Lipsa Das walks through the numbers behind our annual survey of 1,350 marketers.'),
  ep('loop', 39, 'Voice guides for machines', '2026-01-01', 37, 'How to write a brand voice guide that a model can actually follow.'),
  ep('loop', 38, 'Who reviews the robot?', '2025-12-18', 44, 'Designing a review step that catches confident mistakes without slowing everyone down.'),
  ep('loop', 37, 'AI in the sales handoff', '2025-12-04', 39, 'Jay Fuchs joins to talk about AI-written follow-ups and where reps draw the line.'),
  ep('loop', 36, 'Measuring content quality', '2025-11-20', 46, 'Beyond traffic: the quality signals our editors track every week.'),
  ep('loop', 35, 'The first 90 days of an AI rollout', '2025-11-06', 50, 'A playbook for introducing AI tools to a team that is skeptical, and right to be.'),
  ep('frontline', 18, 'Support is the new marketing', '2026-01-08', 36, 'Why the best brand moments now happen in the support queue.', 'support-is-the-new-marketing'),
  ep('frontline', 17, 'The shareable reply', '2025-12-10', 33, 'What makes a customer screenshot a support reply and post it, in a good way.'),
  ep('frontline', 16, 'Silent accounts', '2025-11-12', 29, 'When a busy customer stops filing tickets, it is usually not good news.'),
  ep('frontline', 15, 'Hiring for empathy', '2025-10-15', 41, 'Interview questions that find people who stay calm with an upset customer.'),
]

export const showById = (id: string) => SHOWS.find((s) => s.id === id)
export const episodeById = (id: string) => EPISODES.find((e) => e.id === id)
export const episodesOf = (show: string) => EPISODES.filter((e) => e.show === show).sort((a, b) => b.date.localeCompare(a.date))
export const latestEpisodes = (n = 4) => [...EPISODES].sort((a, b) => b.date.localeCompare(a.date)).slice(0, n)
