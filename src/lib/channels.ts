import {
  Mail,
  LayoutTemplate,
  ClipboardList,
  Share2,
  FileText,
  Megaphone,
  Handshake,
  Rocket,
  MessageSquare,
  PenSquare,
  GitBranch,
  Filter,
  Send,
  FlaskConical,
  LineChart,
  Globe,
  Sparkles,
  Tag,
  UserPlus,
  ShieldCheck,
  ListChecks,
  MousePointerClick,
  Inbox,
  Lock,
  Calendar,
  Search,
  Link2,
  RefreshCw,
  Gauge,
  LayoutDashboard,
  DollarSign,
  Bell,
  MessageCircle,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { Availability } from '@/lib/availability'
import { capabilityHrefBySlug } from '@/lib/platform'

export type Family = 'acquisition' | 'activation'

export const FAMILIES: Record<Family, { label: string; blurb: string }> = {
  acquisition: { label: 'Acquisition', blurb: 'Bring users to the door.' },
  activation: { label: 'Activation & lifecycle', blurb: 'Engage them inside the product.' },
}

export type FeatureSection = {
  icon: LucideIcon
  title: string
  body: string
  /** omit when shipped; 'roadmap' renders the mark and suppresses any present-tense tick */
  availability?: Availability
}
export type Comparison = {
  theirLabel: string
  /** `us: 'roadmap'` is NOT a tick — the row renders as planned, never as a capability. */
  rows: { label: string; them: boolean; us: boolean | Availability }[]
}
export type Faq = { q: string; a: string }
/** A sub-surface of a single channel (e.g. Messaging → in-app / push / SMS). */
export type Flavor = {
  key: string
  name: string
  icon: LucideIcon
  tagline: string
  body: string
  bullets: string[]
  replaces: string
}

export type Channel = {
  slug: string
  name: string
  family: Family
  icon: LucideIcon
  /** omit when shipped; 'roadmap' banners the page and marks the card */
  availability?: Availability
  /** one-line description for the card */
  card: string
  seoTitle: string
  seoDescription: string
  h1: string
  /** word/phrase within the H1 to highlight in brand violet */
  keyword?: string
  /** lead paragraph under the H1 */
  intro: string
  /** "strong on its own" — what it does, vs the point tool */
  standalone: string
  bullets: string[]
  /** the point tools it stands up to */
  replaces: string
  /** the unified kicker — why it's more in Poily */
  unified: string
  related: string[]
  /** deep-page sections — render only when present (omit to hide for staging) */
  featureSections?: FeatureSection[]
  /** sub-surfaces rendered as stacked sections (e.g. Messaging → in-app / push / SMS) */
  flavors?: Flavor[]
  comparison?: Comparison
  faq?: Faq[]
}

export const CHANNELS: Channel[] = [
  {
    slug: 'email',
    name: 'Email',
    family: 'acquisition',
    icon: Mail,
    card: 'Campaigns and lifecycle sequences that convert.',
    seoTitle: 'SaaS Email Marketing & Lifecycle — Poily',
    seoDescription:
      'Campaigns and lifecycle email for SaaS on one customer record with your forms, pages and plans — on your brand, from your own domain.',
    h1: 'Lifecycle email on the same record as your plans.',
    keyword: 'email',
    intro:
      'Broadcasts and multi-step lifecycle sequences, on your brand, sent from your own authenticated domain — with consent and suppression enforced on every send.',
    standalone:
      'A visual campaign builder, reusable templates on your brand, audience targeting with consent built in, branching sequences, and first-class stats. A/B testing and send-time optimization are on the roadmap.',
    bullets: [
      'Broadcast campaigns + multi-step lifecycle sequences that branch yes/no.',
      'On-brand blocks and reusable templates; AI drafts grounded in your brand kit.',
      'Opens, clicks, bounces — and the leads and form submissions each campaign produced.',
    ],
    replaces: 'Mailchimp · Customer.io · Klaviyo · Braze',
    unified:
      'The difference: email lives on the same customer record as your forms, pages and plans. Today that means every campaign shows the leads it produced, not just the clicks, and segments read each customer’s plan, lifecycle stage and product usage — “Pro trials who hit the API limit,” not just “opened last week.” Where it is going: triggers on that usage the moment it happens, and the MRR each campaign drove.',
    related: ['onboarding', 'messaging', 'forms'],
    featureSections: [
      {
        icon: PenSquare,
        title: 'Visual campaign builder',
        body: 'Compose broadcasts from reusable, on-brand blocks — no HTML and no dev ticket. Save templates your whole team reuses.',
      },
      {
        icon: GitBranch,
        title: 'Lifecycle sequences',
        body: 'Multi-step journeys — welcome, nurture, follow-up — started by a form submission, a new lead or a tag, with delays and yes/no branches on tag, status and source. Branching on opens and clicks is next.',
      },
      {
        icon: Filter,
        title: 'Plan-aware segmentation',
        body: 'Segment people by lifecycle stage, plan and subscription status, where they first and last came from, and the product usage your app sends. Live audiences that recompute at every send, not static lists you export. Segments on entitlements are on the roadmap.',
      },
      {
        icon: Send,
        title: 'Authenticated sending, consent enforced',
        body: 'Send from your own domain (SPF/DKIM) through Poily’s provider or yours. Bounces and complaints feed the suppression list, and every send checks consent. Warmup and reputation monitoring are the roadmap half.',
      },
      {
        icon: FlaskConical,
        title: 'A/B & send-time optimization',
        body: 'Test subject lines and content with real significance, and deliver each message at the time each recipient is most likely to open.',
        availability: 'roadmap',
      },
      {
        icon: LineChart,
        title: 'Reporting that ends at MRR',
        body: 'Opens and clicks, of course — but also the trials started and subscriptions created, so you see the revenue each campaign actually drove. Opens, clicks, leads and source are live today; the trial-and-subscription rollup is coming next.',
        availability: 'next',
      },
    ],
    comparison: {
      theirLabel: 'email tool',
      rows: [
        { label: 'Campaigns & lifecycle sequences', them: true, us: true },
        { label: 'Deliverability & sending infrastructure', them: true, us: true },
        { label: 'A/B testing & send-time optimization', them: true, us: 'roadmap' },
        { label: 'Segments by each contact’s plan, stage and usage', them: false, us: true },
        { label: 'Knows each contact’s entitlements', them: false, us: 'roadmap' },
        { label: 'Triggers on real product usage', them: false, us: 'roadmap' },
        { label: 'Attributes campaigns to MRR, not just clicks', them: false, us: 'next' },
        { label: 'One customer record across every channel', them: false, us: true },
      ],
    },
    faq: [
      {
        q: 'What makes this different from a normal email tool?',
        a: 'A standalone email tool sees opens and clicks. Poily keeps email on the same customer record as your forms, pages and plans, so a campaign shows the leads it produced today. Targeting by plan, entitlement and product usage — and measuring the subscriptions a campaign produced — is the roadmap.',
      },
      {
        q: 'Can I migrate from Mailchimp or Customer.io?',
        a: 'Not with a one-click importer yet. Contacts can be added, and templates rebuilt with the block builder or AI; a direct importer for audiences, templates and sequences is on the roadmap.',
      },
      {
        q: 'Do you handle deliverability and sending?',
        a: 'Sending and authentication (SPF/DKIM) are built in, through Poily’s provider or your own, and bounces and complaints suppress automatically. Warmup and reputation monitoring are on the roadmap.',
      },
      {
        q: 'Can emails trigger on product usage or plan?',
        a: 'Not yet — that is the design intent. Sequences start today on a form submission, a new lead or a tag. Triggers on a gate hit, a trial start or a usage threshold, reading the same entitlements as the rest of Poily, are on the roadmap.',
      },
      {
        q: 'Is there AI for writing emails?',
        a: 'Yes — AI drafts on-brand emails grounded in your brand kit. Drafting a whole sequence from a goal, subject-line variants and send-time optimization are on the roadmap.',
      },
    ],
  },
  {
    slug: 'landing-pages',
    name: 'Landing pages & sites',
    family: 'acquisition',
    icon: LayoutTemplate,
    card: 'On-brand landing pages with A/B testing, on your own domain.',
    seoTitle: 'SaaS Landing Page & Site Builder — Poily',
    seoDescription:
      'Build on-brand landing pages served on your own domain, with A/B testing built in and pricing tables that always match your real plans.',
    h1: 'Landing pages that already know your funnel.',
    keyword: 'Pages and sites',
    intro:
      'A builder for on-brand landing pages — generated by AI, tested with real A/B splits, and served on your own domain.',
    standalone:
      'A section-based editor, responsive by default, with reusable templates on your brand kit, SEO and share metadata, and publishing to your own domain. Pages are structured — not HTML blobs — so they stay editable and on-brand.',
    bullets: [
      'Section-based editor with brand-kit styling and reusable templates.',
      'Served on your own domain through a single rewrite rule on your host.',
      'Server-side A/B tests, and pricing tables that read your real plans.',
    ],
    replaces: 'Webflow · Unbounce · Framer · Carrd',
    unified:
      'The difference: a pricing table or CTA on a Poily page renders from the same plan-token as your in-app billing and onboarding — so the published price and the charged price can never drift. A form fill resolves to the one customer record, and every view and conversion is counted per page and per variant.',
    related: ['forms', 'content-seo', 'email'],
    featureSections: [
      {
        icon: LayoutTemplate,
        title: 'Section-based editor',
        body: 'Build from sections styled by your brand kit, and save any page as a reusable template. Structured pages, not HTML blobs — so they stay editable.',
      },
      {
        icon: Globe,
        title: 'On your own domain',
        body: 'Pages appear at yourdomain.com/p/… through one rewrite rule on your existing host, under your existing SSL. Full multi-page sites with navigation are on the roadmap.',
      },
      {
        icon: FlaskConical,
        title: 'A/B testing built in',
        body: 'Split traffic between variants on the server, before the page renders. Views and conversions are counted per variant, and a rate is only shown once the sample is large enough to mean something.',
      },
      {
        icon: Sparkles,
        title: 'AI page generation',
        body: 'Describe the page — or hand Poily a link, a screenshot, or pasted HTML as a model — and it generates a complete, on-brand draft you can edit, grounded in your brand and product.',
      },
      {
        icon: Tag,
        title: 'Plan-aware pricing & CTAs',
        body: 'Pricing tables and CTAs render from your real plans, so a page can never show a price your checkout doesn’t charge.',
      },
      {
        icon: ClipboardList,
        title: 'Forms that capture',
        body: 'Embed conversational forms that resolve straight to the unified customer record — a lead, not a spreadsheet row.',
      },
      {
        icon: LineChart,
        title: 'Tracked, not just viewed',
        body: 'Every visit is a touch on the unified timeline, attributable to the trial and subscription it eventually influenced.',
        availability: 'next',
      },
    ],
    comparison: {
      theirLabel: 'website builder',
      rows: [
        { label: 'Visual page builder', them: true, us: true },
        { label: 'Served on your own domain', them: true, us: true },
        { label: 'Server-side A/B testing', them: true, us: true },
        { label: 'Responsive, on-brand templates', them: true, us: true },
        { label: 'Pricing tables that read your real plans', them: false, us: true },
        { label: 'Form fills become customers, not rows', them: false, us: true },
        { label: 'Page views attributed to revenue', them: false, us: 'next' },
        { label: 'One customer record across every channel', them: false, us: true },
      ],
    },
    faq: [
      {
        q: 'Can I use my own domain?',
        a: 'Yes — add one rewrite rule on the host that already serves your site, and pages appear at yourdomain.com/p/… under your existing SSL. Poily does not register domains or issue certificates.',
      },
      {
        q: 'How is this different from Webflow or Unbounce?',
        a: 'They build beautiful pages — but they don’t know your plans, your customers, or your revenue. A Poily pricing table reads your real plans, a form fill becomes a customer, and A/B results are counted per variant. Attributing a page view to the subscription it influenced is coming next.',
      },
      {
        q: 'Can it generate pages with AI?',
        a: 'Yes — describe what you want, or give it a link, screenshot or pasted HTML as a model, and Poily generates a complete, structured, on-brand page (not an HTML blob), grounded in your brand kit and ready to edit.',
      },
      {
        q: 'Do pricing pages stay in sync with billing?',
        a: 'Always. The pricing table renders from the same plan definition as your checkout and in-app billing, so the published price and the charged price can’t drift.',
      },
      {
        q: 'Can I build a full site, not just landing pages?',
        a: 'Not yet. Today Poily builds individual landing pages on your domain; multi-page sites with shared navigation are on the roadmap.',
      },
    ],
  },
  {
    slug: 'forms',
    name: 'Forms',
    family: 'acquisition',
    icon: ClipboardList,
    card: 'Conversational forms and surveys that capture and route leads.',
    seoTitle: 'Conversational Forms & Lead Capture for SaaS — Poily',
    seoDescription:
      'Conversational forms, surveys, and lead-capture for SaaS that resolve straight to your customer record and trigger lifecycle automation.',
    h1: 'Forms that capture, qualify, and route — automatically.',
    keyword: 'Forms',
    intro:
      'Conversational forms, multi-step surveys, and lead-capture widgets that feel native to your brand.',
    standalone:
      'Conversational, one-question-at-a-time flows or classic forms, with logic jumps, 20+ question types, scored quizzes, and embeddable widgets. Submissions are validated and stored, with clear states throughout.',
    bullets: [
      'Conversational, multi-step forms with conditional logic.',
      'Embed anywhere or host on your domain; native to your brand.',
      'Every submission resolves to the unified customer record.',
    ],
    replaces: 'Typeform · Tally · Jotform',
    unified:
      'The difference: a submission isn’t a row in a spreadsheet — it becomes (or enriches) a real customer, instantly segmentable and ready to start an email sequence. Campaign and UTM source are captured automatically, so every lead arrives already attributed.',
    related: ['landing-pages', 'email', 'onboarding'],
    featureSections: [
      {
        icon: MessageSquare,
        title: 'Conversational flows',
        body: 'One-question-at-a-time forms with logic jumps that feel like a conversation, not a wall of fields.',
      },
      {
        icon: ClipboardList,
        title: 'Surveys & lead capture',
        body: 'Multi-step surveys, qualification questions, and embeddable lead-capture widgets.',
      },
      {
        icon: LayoutTemplate,
        title: 'On-brand, embed anywhere',
        body: 'Styled by your brand kit; embed on any site with a snippet, or host on your own domain.',
      },
      {
        icon: UserPlus,
        title: 'Becomes a customer, not a row',
        body: 'Every submission resolves to the unified customer record — instantly segmentable, not a CSV you have to sync.',
      },
      {
        icon: GitBranch,
        title: 'Plan-aware routing & triggers',
        body: 'Route, tag, and trigger on answers and the submitter’s plan — a fill can start a trial. Today a submission notifies your team and can enroll the lead in an email sequence.',
        availability: 'roadmap',
      },
      {
        icon: ListChecks,
        title: 'Quizzes & booking',
        body: 'Scored quizzes with result tiers, and a booking step that hands the respondent to Calendly or Cal.com — embedded or redirected, name and email prefilled.',
      },
      {
        icon: Sparkles,
        title: 'Import or generate',
        body: 'Point Poily at a form on your site and it recreates it, or describe the form you need and AI builds it on your brand.',
      },
      {
        icon: ShieldCheck,
        title: 'Validation & spam protection',
        body: 'Inline validation, clear loading, success, and error states, and built-in spam protection.',
      },
    ],
    comparison: {
      theirLabel: 'form tool',
      rows: [
        { label: 'Conversational, multi-step forms', them: true, us: true },
        { label: 'Logic jumps, quizzes, embeds', them: true, us: true },
        { label: 'On-brand styling', them: true, us: true },
        { label: 'Submissions become real customers', them: false, us: true },
        { label: 'Knows the submitter’s plan & usage', them: false, us: 'roadmap' },
        { label: 'Starts an email sequence on submit', them: false, us: true },
        { label: 'One customer record across every channel', them: false, us: true },
      ],
    },
    faq: [
      {
        q: 'Are these conversational forms or classic forms?',
        a: 'Both — build one-question-at-a-time conversational flows or classic multi-field forms, with logic jumps either way.',
      },
      {
        q: 'How is this different from Typeform or Tally?',
        a: 'Those collect responses into a spreadsheet you then sync somewhere. In Poily a submission becomes (or enriches) a real customer on the unified record — instantly segmentable and ready to start an email sequence.',
      },
      {
        q: 'Can I embed a form on my existing site?',
        a: 'Yes — embed anywhere with a snippet, or host the form on your own domain. It’s styled by your brand kit either way.',
      },
      {
        q: 'What happens after someone submits?',
        a: 'The submission resolves to the customer record with its campaign and source attached, notifies your team, and can enroll the lead in an email sequence — automatically, with no Zapier in between. Tagging on submit and starting a trial are on the roadmap.',
      },
      {
        q: 'Do you handle spam and validation?',
        a: 'Inline validation, clear success and error states, and spam protection (a bot trap plus per-visitor rate limiting) are built in.',
      },
    ],
  },
  {
    slug: 'social',
    name: 'Social media',
    family: 'acquisition',
    icon: Share2,
    card: 'Plan, schedule, and publish across your social presence.',
    seoTitle: 'Social Media Scheduling for SaaS — Poily',
    seoDescription:
      'Plan, schedule, and publish across your social channels — with the leads it generates landing in the same pipeline as every other channel.',
    h1: 'Social that feeds the same pipeline as everything else.',
    keyword: 'Social',
    intro:
      'Plan a calendar, schedule, and publish to LinkedIn, X, Facebook, Instagram, Threads, Bluesky, TikTok, YouTube and Pinterest — for every product you run, from one place.',
    standalone:
      'A content calendar, multi-network scheduling, drafts and approvals, and per-post performance.',
    bullets: [
      'One calendar across every product and network, each product in its own colour.',
      'Drafts, approvals, and on-brand AI graphics and video.',
      'Per-post performance, broken out by product line.',
    ],
    replaces: 'Buffer · Hootsuite · Sprout Social',
    unified:
      'The difference: a social-sourced lead isn’t stranded in a separate tool — it lands on the same customer record and attribution model, so social finally shows up in the revenue picture instead of just impressions.',
    related: ['content-seo', 'advertising', 'affiliate'],
    featureSections: [
      {
        icon: Calendar,
        title: 'One calendar for every product',
        body: 'See every social post, email and article across all your products on one calendar — colour-coded by product, filterable, and one click from the product that owns it.',
      },
      {
        icon: Share2,
        title: 'Nine networks, one composer',
        body: 'Schedule and publish to LinkedIn, X, Facebook, Instagram, Threads, Bluesky, TikTok, YouTube and Pinterest, with per-network copy and media — plus Instagram’s first comment.',
      },
      {
        icon: ClipboardList,
        title: 'Drafts & approvals',
        body: 'Draft, review, and approve before anything goes live.',
      },
      {
        icon: Sparkles,
        title: 'AI posts, graphics and video',
        body: 'Draft posts from your content and brand voice, and generate on-brand graphics and short video sized for each network.',
      },
      {
        icon: UserPlus,
        title: 'Leads into the pipeline',
        body: 'Social-sourced leads land on the unified customer record, not a separate inbox.',
      },
      {
        icon: LineChart,
        title: 'Performance in one place',
        body: 'Per-post performance by network and product line, in the same analytics layer as every other channel.',
      },
    ],
    comparison: {
      theirLabel: 'scheduler',
      rows: [
        { label: 'Calendar & multi-network scheduling', them: true, us: true },
        { label: 'Drafts & approvals', them: true, us: true },
        { label: 'Per-post analytics', them: true, us: true },
        { label: 'Leads land on one customer record', them: false, us: true },
        { label: 'Attributed to pipeline & MRR', them: false, us: 'next' },
        { label: 'Audiences shared with ads & email', them: false, us: 'roadmap' },
        { label: 'One customer record across every channel', them: false, us: true },
      ],
    },
    faq: [
      {
        q: 'How is this different from Buffer or Hootsuite?',
        a: 'Schedulers stop at the post. Poily ties social to the same pipeline as everything else, so a social-sourced lead becomes a known customer and shows up in your revenue, not just your impressions.',
      },
      {
        q: 'Can AI help write posts?',
        a: 'Yes — draft posts grounded in your brand and content, and repurpose long-form into social-ready pieces.',
      },
      {
        q: 'Do approvals exist?',
        a: 'Yes — draft, review, and approve before anything publishes.',
      },
      {
        q: 'Can I see what social actually drove?',
        a: 'Because social leads land on the unified record, you can connect a post to the trial and subscription it influenced.',
      },
    ],
  },
  {
    slug: 'content-seo',
    name: 'Content & SEO',
    family: 'acquisition',
    icon: FileText,
    card: 'Publish content built to rank, from one CMS.',
    seoTitle: 'SaaS Content Marketing & SEO CMS — Poily',
    seoDescription:
      'Publish SEO content from one CMS: AI drafts grounded in your product and your own archive, a full blog site generated on every publish, on your own domain.',
    h1: 'Content that knows your product — and everything you’ve already published.',
    keyword: 'Content',
    intro: 'A CMS and SEO workflow for publishing content built to rank — on your own domain.',
    standalone:
      'A structured editor, on-brand templates, scheduling, SEO fields for titles, meta and share images, and AI-placed internal links.',
    bullets: [
      'Structured CMS with on-brand templates and scheduling.',
      'SEO fields, internal links placed by AI, and RSS, sitemap and tag pages built for you.',
      'Published to your own domain — its own host, or yourdomain.com/blog.',
    ],
    replaces: 'WordPress · Contentful · Surfer/Clearscope',
    unified:
      'The difference: every published post is indexed back into your knowledge base, so the next draft stays consistent with what you have already said and links to it. Where it is going: content engagement as a tracked touch on the unified timeline, so a post connects to the trial and subscription it produced.',
    related: ['landing-pages', 'social', 'email'],
    featureSections: [
      {
        icon: FileText,
        title: 'Structured CMS',
        body: 'Write in a structured editor with on-brand templates and scheduling.',
      },
      {
        icon: Search,
        title: 'SEO fields',
        body: 'Meta title, description and share image on every post, with canonical tags, a sitemap and robots.txt generated for you. Live keyword guidance and refresh alerts are on the roadmap.',
      },
      {
        icon: Sparkles,
        title: 'AI briefs & drafts',
        body: 'Plan a post from a brief and draft it section by section, grounded in your real product facts (RAG) — accurate, not generic.',
      },
      {
        icon: Link2,
        title: 'Grounded in your own archive',
        body: 'Published posts are indexed back into your knowledge base, so AI drafts stay consistent with what you have already published and place internal links to it automatically.',
      },
      {
        icon: Globe,
        title: 'A full blog site, on your domain',
        body: 'Every publish rebuilds the index, tag pages, RSS feed and sitemap — on its own host or under yourdomain.com/blog. Each post is also available through the API for headless sites.',
      },
      {
        icon: LineChart,
        title: 'Content → revenue',
        body: 'See the trials and subscriptions each piece influenced, not just sessions.',
        availability: 'roadmap',
      },
    ],
    comparison: {
      theirLabel: 'CMS',
      rows: [
        { label: 'Structured editor & templates', them: true, us: true },
        { label: 'SEO fields, sitemap & RSS', them: true, us: true },
        { label: 'Publish to your domain', them: true, us: true },
        { label: 'Engagement on one customer record', them: false, us: 'roadmap' },
        { label: 'Content attributed to MRR', them: false, us: 'roadmap' },
        { label: 'AI grounded in your product knowledge', them: false, us: true },
        { label: 'One customer record across every channel', them: false, us: true },
      ],
    },
    faq: [
      {
        q: 'Is this a full CMS?',
        a: 'Yes — a structured editor, on-brand templates, scheduling, and publishing to your own domain.',
      },
      {
        q: 'How is this different from WordPress plus an SEO tool?',
        a: 'Those publish and score content. Poily drafts from your own product knowledge and your published archive, so posts stay accurate and link to each other. Connecting each piece to the trials and subscriptions it influenced is on the roadmap.',
      },
      {
        q: 'Can AI write content?',
        a: 'Yes — planned from a brief and drafted section by section, grounded in your real product facts, your brand, and what you have already published (vector RAG), so it’s accurate and on-message, not generic.',
      },
      {
        q: 'Can I measure content’s impact on revenue?',
        a: 'Not yet. Published posts are not view-tracked today; making engagement a touch on the unified timeline, attributable to the MRR it influenced, is on the roadmap.',
      },
    ],
  },
  {
    slug: 'advertising',
    name: 'Digital advertising',
    availability: 'roadmap',
    family: 'acquisition',
    icon: Megaphone,
    card: 'Paid search and social, with audiences synced and ROAS in MRR.',
    seoTitle: 'SaaS Digital Advertising & ROAS Attribution — Poily',
    seoDescription:
      'Run paid search and social, sync plan-based audiences to Google, Meta, and LinkedIn, and measure ROAS against real MRR — not clicks.',
    h1: 'Digital advertising that measures ROAS in MRR.',
    keyword: 'Digital advertising',
    intro:
      'Run paid search and social, build audiences from your own data, and see return measured against real revenue.',
    standalone:
      'Campaign management across networks, audience building, creative variants, and budget pacing.',
    bullets: [
      'Manage paid search + social campaigns across Google, Meta, LinkedIn.',
      'Build audiences from plan + behavior; sync them automatically.',
      'Creative variants and budget pacing with anomaly alerts.',
    ],
    replaces: 'Native ad managers · Metadata.io · a reverse-ETL audience sync',
    unified:
      'The difference: audiences are built from the same plan and behavior data as everything else (no CSV exports), and ROAS is measured against the actual subscriptions ads produced — so you optimize to MRR, not to clicks a generic pixel guessed at.',
    related: ['social', 'affiliate', 'content-seo'],
    featureSections: [
      {
        icon: Megaphone,
        title: 'Paid search & social',
        body: 'Manage campaigns across Google, Meta, and LinkedIn from one place.',
      },
      {
        icon: Filter,
        title: 'Plan-based audiences',
        body: 'Build audiences from plan and behavior — “Pro trials who churned,” not a static uploaded list.',
      },
      {
        icon: RefreshCw,
        title: 'Automatic audience sync',
        body: 'Push audiences to the ad networks automatically — no CSV export-and-import.',
      },
      {
        icon: Sparkles,
        title: 'Creative variants',
        body: 'Generate and test creative variants grounded in your brand.',
      },
      {
        icon: Gauge,
        title: 'Budget pacing',
        body: 'Pace spend and get anomaly alerts before a campaign runs away.',
      },
      {
        icon: LineChart,
        title: 'ROAS in MRR',
        body: 'Return measured against the actual subscriptions ads produced.',
      },
    ],
    comparison: {
      theirLabel: 'ad manager',
      rows: [
        { label: 'Campaign management across networks', them: true, us: 'roadmap' },
        { label: 'Audience building', them: true, us: 'roadmap' },
        { label: 'Creative variants', them: true, us: 'roadmap' },
        { label: 'Audiences built from plan data', them: false, us: 'roadmap' },
        { label: 'Automatic sync (no CSV)', them: false, us: 'roadmap' },
        { label: 'One customer record across every channel', them: false, us: true },
      ],
    },
    faq: [
      {
        q: 'Which ad networks?',
        a: 'Paid search and social across Google, Meta, and LinkedIn.',
      },
      {
        q: 'How is this different from the native ad managers?',
        a: 'They measure clicks and conversions a pixel guessed at. Poily builds audiences from your real plan data and measures ROAS against the subscriptions ads actually produced.',
      },
      {
        q: 'Do I have to export audiences?',
        a: 'No — audiences build from your unified data and sync to the networks automatically.',
      },
      {
        q: 'Can I measure true ROAS?',
        a: 'Not yet. Measuring return against real MRR is the design intent — Poily owns your plans, so it knows the subscription an ad produced — but neither the ad channel nor the revenue rollup is built. Treat ROAS in MRR as the roadmap, not as something you can run today.',
      },
    ],
  },
  {
    slug: 'affiliate',
    name: 'Affiliate & influencer',
    family: 'acquisition',
    icon: Handshake,
    availability: 'roadmap',
    card: 'Recruit partners and creators; pay on subscriptions they drive.',
    seoTitle: 'SaaS Affiliate & Influencer Program Software — Poily',
    seoDescription:
      'Run affiliate and influencer programs that pay commission on the actual subscriptions partners drive — not clicks — because Poily owns the subscription.',
    h1: 'Affiliate & influencer that pays out on real subscriptions — not clicks.',
    keyword: 'Affiliate & influencer',
    intro:
      'Recruit partners and creators, hand out trackable links, and pay out on real revenue.',
    standalone:
      'Partner onboarding, trackable links and codes, partner dashboards, and payouts.',
    bullets: [
      'Trackable referral links and codes per partner or creator.',
      'Partner dashboards showing their attributed revenue.',
      'Commission rules tied to plans and real subscriptions.',
    ],
    replaces: 'PartnerStack · Rewardful · FirstPromoter · Impact · GRIN · Upfluence',
    unified:
      'The difference: commission is computed on the actual subscription Poily already owns — not a click a third-party tool can’t verify. It’s the closed loop applied to partners: a referral becomes a trial becomes a paid plan becomes a trustworthy payout.',
    related: ['social', 'advertising', 'email'],
    featureSections: [
      {
        icon: UserPlus,
        title: 'Partner & creator onboarding',
        body: 'Recruit and onboard affiliates and influencers, each with their own portal.',
      },
      {
        icon: Link2,
        title: 'Trackable links & codes',
        body: 'Give every partner a referral link and code that ties back to real subscriptions.',
      },
      {
        icon: LayoutDashboard,
        title: 'Partner dashboards',
        body: 'Each partner sees their referrals, conversions, and attributed revenue.',
      },
      {
        icon: DollarSign,
        title: 'Commission on real subs',
        body: 'Commission rules computed on the actual subscription — not unverifiable clicks.',
      },
      {
        icon: ShieldCheck,
        title: 'Fraud & anomaly checks',
        body: 'Flag suspicious referrals before they cost you a payout.',
      },
      {
        icon: Sparkles,
        title: 'Creator fit scoring',
        body: 'Score partner and creator fit to your product and audience.',
      },
    ],
    comparison: {
      theirLabel: 'affiliate tool',
      rows: [
        { label: 'Partner onboarding & portals', them: true, us: 'roadmap' },
        { label: 'Trackable links & codes', them: true, us: 'roadmap' },
        { label: 'Payouts', them: true, us: 'roadmap' },
        { label: 'Commission on real subscriptions', them: false, us: 'roadmap' },
        { label: 'Verified against the subscription itself', them: false, us: 'roadmap' },
        { label: 'Attributed to MRR', them: false, us: 'roadmap' },
        { label: 'One customer record across every channel', them: false, us: true },
      ],
    },
    faq: [
      {
        q: 'Affiliate and influencer both?',
        a: 'Not yet — both are designed to run from one place, paid on real revenue. The closest piece available today is per-recipient share links in email campaigns, which credit whoever forwarded a link.',
      },
      {
        q: 'How is this different from PartnerStack or Rewardful?',
        a: 'They pay on clicks or conversions a third-party tool tracks. Poily is designed to compute commission on the subscription itself, which it already knows — so payouts are trustworthy and tied to MRR. It is not built yet.',
      },
      {
        q: 'How is commission calculated?',
        a: 'The design is commission on the real subscription — flat, percentage, or recurring — because Poily owns the subscription end of the journey. Not available yet.',
      },
      {
        q: 'How do you prevent fraud?',
        a: 'Planned: suspicious referrals flagged before payout, and commission verified against the subscription itself. Not built yet.',
      },
    ],
  },
  {
    slug: 'onboarding',
    name: 'Onboarding',
    family: 'activation',
    icon: Rocket,
    availability: 'roadmap',
    card: 'Welcome flows and checklists that drive users to their first “aha”.',
    seoTitle: 'SaaS User Onboarding & Activation — Poily',
    seoDescription:
      'No-code onboarding for SaaS: welcome surveys, checklists, and guided setup that are plan-aware — driving activation, upgrades, and attributed MRR.',
    h1: 'Onboarding that’s part of the funnel — and knows their plan.',
    keyword: 'Onboarding',
    intro:
      'A no-code builder for welcome flows, getting-started checklists, and guided setup that get a new user to value fast.',
    standalone:
      'A multi-step welcome survey, checklists, guided tours, and progress tracking — all built without engineering.',
    bullets: [
      'Welcome surveys, checklists, and guided setup, no code.',
      'Trigger on real product usage and lifecycle stage.',
      'Track activation as a step in the same funnel as acquisition.',
    ],
    replaces: 'Appcues · Pendo · Userpilot · Userflow · Chameleon',
    unified:
      'The difference: onboarding is a composition over forms, automation, in-app messaging, and entitlements — so it’s plan-aware. It knows the gate a user just hit, can fire a real upgrade, and credits the MRR. Generic PLG tools can’t: they don’t own your plans or billing.',
    related: ['messaging', 'forms', 'email'],
    featureSections: [
      {
        icon: ClipboardList,
        title: 'Welcome survey',
        body: 'A multi-step welcome survey that learns about each new user — and routes them by what they say.',
      },
      {
        icon: ListChecks,
        title: 'Getting-started checklists',
        body: 'Checklists and guided setup that drive users to their first “aha,” tracked to completion.',
      },
      {
        icon: MousePointerClick,
        title: 'Guided tours & tooltips',
        body: 'In-product tours, tooltips, and hotspots that show users the next best step.',
      },
      {
        icon: GitBranch,
        title: 'A composition, not a silo',
        body: 'Built from forms, automation, in-app messaging, and entitlements — one orchestration, not four disconnected tools.',
      },
      {
        icon: Tag,
        title: 'Plan-aware activation → upgrade',
        body: 'Knows the gate a user hits and can fire a real upgrade in-flow, priced to their plan, crediting the MRR.',
      },
      {
        icon: LineChart,
        title: 'Activation in the funnel',
        body: 'Activation is a tracked step in the same funnel as acquisition — measured to revenue, not just product events.',
      },
    ],
    comparison: {
      theirLabel: 'onboarding tool',
      rows: [
        { label: 'Welcome flows, checklists, guided tours', them: true, us: 'roadmap' },
        { label: 'In-product tooltips & hotspots', them: true, us: 'roadmap' },
        { label: 'Targeting by product behavior', them: true, us: 'roadmap' },
        { label: 'Knows the user’s plan & entitlements', them: false, us: 'roadmap' },
        { label: 'Fires a real upgrade in-flow', them: false, us: 'roadmap' },
        { label: 'Activation attributed to MRR', them: false, us: 'roadmap' },
        { label: 'One customer record across every channel', them: false, us: true },
      ],
    },
    faq: [
      {
        q: 'Is this no-code?',
        a: 'Not yet. Today you can build the welcome survey with Poily forms, no code; checklists and guided setup are on the roadmap.',
      },
      {
        q: 'How is this different from Appcues or Pendo?',
        a: 'Those run onboarding as a side tool that doesn’t know your plans or billing. Poily’s onboarding is designed to be plan-aware: to know the gate a user hits, fire a real upgrade in-flow, and credit the MRR — on the same customer record as your email and billing. It is not built yet.',
      },
      {
        q: 'Can onboarding drive upgrades?',
        a: 'That is the design: when a user hits a gate during setup, onboarding routes them straight into a self-serve upgrade, priced to their plan. Not available yet.',
      },
      {
        q: 'What is it built from?',
        a: 'It is designed as a composition over your forms (welcome survey) and automation (lifecycle) — both available today — plus in-app messaging, which is on the roadmap, and your plan entitlements.',
      },
      {
        q: 'Can I measure activation?',
        a: 'Not yet. Activation as a tracked step in the same funnel as acquisition — connecting a checklist completion to the trial and subscription it led to — is on the roadmap.',
      },
    ],
  },
  {
    slug: 'messaging',
    name: 'Messaging',
    family: 'activation',
    icon: MessageSquare,
    availability: 'roadmap',
    card: 'One channel, three flavors — in-app, push, and SMS.',
    seoTitle: 'In-App, Push & SMS Messaging for SaaS — Poily',
    seoDescription:
      'One messaging channel with three flavors — in-app messages, push notifications, and SMS — triggered by real usage and entitlements, escalated in one journey, attributed to MRR.',
    h1: 'One messaging channel. Every surface.',
    keyword: 'messaging channel',
    intro:
      'Reach users wherever they are — in-app, push, or SMS — from one channel, with progressive native-device reach: in the product, on their device, or on any phone.',
    standalone:
      'A visual builder for in-app messages, push, and SMS, with audience targeting, A/B testing on one shared experiment engine, and per-message stats — three point tools collapsed into one channel.',
    bullets: [
      'Three flavors, one channel: in-app (modals, banners, tooltips, inbox), push, and SMS.',
      'Progressive reach — escalate in-app → push → SMS in a single journey.',
      'Real-time, behavior- and entitlement-triggered; attributed to MRR.',
    ],
    replaces: 'Intercom · Appcues · Pendo · OneSignal · Braze · Twilio · Attentive',
    unified:
      'The difference: one journey escalates across surfaces — an in-app banner when they’re in the product, a push when they’ve left, an SMS when a payment fails — each priced to their plan and attributed to the MRR it moves. You replace three stitched-together tools with one channel on one customer record.',
    related: ['onboarding', 'email', 'landing-pages'],
    flavors: [
      {
        key: 'in-app',
        name: 'In-app messaging',
        icon: MessageSquare,
        tagline: 'Reach users at peak intent — inside the product.',
        body: 'Modals, slide-ins and banners, tooltips and hotspots, and a persistent in-app inbox — fired by live behavior and entitlements. The headline move: a contextual paywall fires the instant a user hits a gate, priced to their plan, one click to upgrade.',
        bullets: [
          'Modals, banners, tooltips/hotspots, and an in-app inbox.',
          'Contextual paywalls priced to each user’s plan.',
          'Real-time, behavior- and entitlement-triggered targeting.',
        ],
        replaces: 'Intercom (in-app) · Appcues · Pendo · Userpilot · Chameleon',
      },
      {
        key: 'push',
        name: 'Push notifications',
        icon: Bell,
        tagline: 'Reach them after they’ve left — same trigger, same loop.',
        body: 'Web and mobile push for re-engagement and escalation when a user isn’t in the product. A journey shows an in-app message first, then escalates to push once they’ve left — and, when the owner enables it, the push also lands in the in-app inbox so nothing is missed. Delivery is wrapped (APNs/FCM), not built.',
        bullets: [
          'Web and mobile push from one builder — delivery wrapped (APNs/FCM).',
          'Escalates from an in-app message inside one journey.',
          'A strong fit for mobile-first and push-capable products.',
        ],
        replaces: 'OneSignal · Braze · Airship · Firebase (FCM)',
      },
      {
        key: 'sms',
        name: 'SMS',
        icon: MessageCircle,
        tagline: 'The escalation that follows the money.',
        body: 'Text for the highest-intent moments — led by dunning and failed-payment recovery (“your payment failed, tap to fix”). It fires from the same billing events Poily owns, so a recovery text links straight to the subscription it saves. Bring your own number (10DLC); Poily wraps the carrier and handles consent and opt-out. Premium opt-in.',
        bullets: [
          'Led by failed-payment recovery, tied to recovered MRR.',
          'Bring your own number (10DLC); consent & opt-out handled.',
          'Premium opt-in — the top rung of the reach ladder.',
        ],
        replaces: 'Twilio (raw) · Attentive · Klaviyo (SMS) · Postscript',
      },
    ],
    comparison: {
      theirLabel: 'stitched stack',
      rows: [
        { label: 'In-app messages (modals, banners, tooltips, inbox)', them: true, us: 'roadmap' },
        { label: 'Web & mobile push', them: true, us: 'roadmap' },
        { label: 'SMS', them: true, us: 'roadmap' },
        { label: 'One channel instead of three tools', them: false, us: 'roadmap' },
        { label: 'Escalates across surfaces in one journey', them: false, us: 'roadmap' },
        { label: 'Knows each user’s plan & entitlements', them: false, us: 'roadmap' },
        { label: 'Conversions & recovery attributed to MRR', them: false, us: 'roadmap' },
        { label: 'One customer record across every channel', them: false, us: true },
      ],
    },
    faq: [
      {
        q: 'What are the three flavors?',
        a: 'As designed: in-app messages (modals, banners, tooltips, and an inbox), push notifications (web and mobile), and SMS — three ways to reach a user from one channel. None of the three is available yet.',
      },
      {
        q: 'What is “progressive reach”?',
        a: 'The design: a single journey escalates by context: an in-app message while they’re in the product, a push once they’ve left, and an SMS for what truly moves money — like a failed-payment recovery. Email runs alongside as the async baseline.',
      },
      {
        q: 'How is this different from Intercom, OneSignal, or Twilio?',
        a: 'Those are three separate tools that don’t know your plans, billing, or each other. Poily’s messaging is designed as one channel that fires from the same entitlements and event stream, escalates across surfaces in one journey, and attributes every conversion or recovery to MRR. It is not built yet.',
      },
      {
        q: 'Can I show a paywall when someone hits a limit?',
        a: 'Not yet. It is the planned headline use case: the moment a user hits a gate, a contextual paywall fires, priced to their plan, with a one-click upgrade.',
      },
      {
        q: 'Do all three flavors come on every plan?',
        a: 'When it ships, in-app is planned as the core; push and SMS enabled per plan and per tenant, with SMS a premium opt-in (bring your own number). You turn on the surfaces that fit your product.',
      },
    ],
  },
]

export const channelBySlug = (slug: string) => CHANNELS.find((c) => c.slug === slug)

export const acquisitionChannels = CHANNELS.filter((c) => c.family === 'acquisition')
export const activationChannels = CHANNELS.filter((c) => c.family === 'activation')

/** All features grouped by category — powers the shared mega-footer. */
export type FooterLink = { label: string; href: string }
export const FOOTER_GROUPS: { title: string; links: FooterLink[] }[] = [
  {
    title: 'Acquisition channels',
    links: acquisitionChannels.map((c) => ({ label: c.name, href: `/channels/${c.slug}` })),
  },
  {
    title: 'Activation & lifecycle',
    links: activationChannels.map((c) => ({ label: c.name, href: `/channels/${c.slug}` })),
  },
  {
    title: 'Monetization',
    links: [
      { label: 'Plan & entitlement builder', href: capabilityHrefBySlug('plans-entitlements') },
      { label: 'Marketing-to-revenue attribution', href: capabilityHrefBySlug('attribution') },
      { label: 'Checkout on Stripe', href: capabilityHrefBySlug('checkout-trials') },
      { label: 'Branded Billing Portal', href: capabilityHrefBySlug('billing-portal') },
      { label: 'Paywalls & entitlements', href: capabilityHrefBySlug('paywalls') },
      { label: 'Pricing experiments', href: capabilityHrefBySlug('pricing-experiments') },
      { label: 'Custom plans & sales-assist', href: capabilityHrefBySlug('custom-plans') },
    ],
  },
  {
    title: 'Intelligence',
    links: [
      { label: 'Creation Intelligence', href: '/#creation-intelligence' },
      { label: 'Actionable Intelligence', href: '/#intelligence' },
    ],
  },
  {
    title: 'Platform',
    links: [
      { label: 'Automation & lifecycle', href: capabilityHrefBySlug('automation') },
      { label: 'CRM & segmentation', href: capabilityHrefBySlug('crm-segmentation') },
      { label: 'Analytics & reporting', href: capabilityHrefBySlug('analytics') },
      { label: 'Integrations & API', href: capabilityHrefBySlug('integrations-api') },
      { label: 'Developer docs', href: 'https://docs.poily.com' },
    ],
  },
]
