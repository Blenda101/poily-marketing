import {
  Boxes,
  Layers,
  Receipt,
  CreditCard,
  Lock,
  FlaskConical,
  Handshake,
  Repeat,
  Zap,
  Users,
  BarChart3,
  Plug,
  ListTree,
  ShieldAlert,
  RadioTower,
  RefreshCw,
  Link2,
  MousePointerClick,
  Filter,
  DollarSign,
  Megaphone,
  MessagesSquare,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { Comparison, Faq, FeatureSection } from '@/lib/channels'
import type { Availability } from '@/lib/availability'

/**
 * The /platform hub: what sits UNDER the channels. Two groups — Monetization (the wedge:
 * Poily owns your plans) and Platform (the shared record, automation and reporting).
 * A capability with `detail` gets its own page at /platform/[slug]; the rest live as
 * anchored cards on the hub (/platform#slug) until they earn a page.
 *
 * Nomenclature (customer-facing): your portfolio › product › line. Billing runs on Stripe.
 */

export type CapabilityGroup = 'monetization' | 'closed-loop' | 'platform'

export const CAPABILITY_GROUPS: Record<CapabilityGroup, { label: string; title: string; blurb: string }> = {
  monetization: {
    label: 'Monetization',
    title: 'Own your plans. Monetize on purpose.',
    blurb:
      'Plans, prices, limits and upgrades defined once — and read by your pricing page, checkout, product and marketing.',
  },
  'closed-loop': {
    label: 'Closed loop',
    title: 'Where marketing meets monetization.',
    blurb:
      'Because Poily runs your marketing and owns your plans, every campaign is followed all the way to the revenue it earns.',
  },
  platform: {
    label: 'Platform',
    title: 'One record underneath everything.',
    blurb:
      'The customer record, automation and reporting every channel shares — one source of truth across every product.',
  },
}

export type CapabilityDetail = {
  seoTitle: string
  seoDescription: string
  h1: string
  /** word/phrase within the H1 to highlight in brand violet */
  keyword?: string
  intro: string
  standalone: string
  bullets: string[]
  replaces: string
  unified: string
  featureSections: FeatureSection[]
  comparison?: Comparison
  faq?: Faq[]
}

export type Capability = {
  slug: string
  name: string
  group: CapabilityGroup
  icon: LucideIcon
  /** one-line description for the card */
  card: string
  /** hub-card bullets (what it does, concretely) */
  points: string[]
  /** omit when shipped; 'roadmap' marks the card */
  availability?: Availability
  related: string[]
  detail?: CapabilityDetail
}

export const CAPABILITIES: Capability[] = [
  /* ─────────────────────────── Monetization ─────────────────────────── */
  {
    slug: 'plans-entitlements',
    name: 'Plan & entitlement builder',
    group: 'monetization',
    icon: Boxes,
    card: 'Define lines, tiers, prices and limits once — Poily becomes the source of truth for what every customer gets.',
    points: [
      'Lines and tiers that inherit, across every product',
      'Monthly, yearly, lifetime and per-seat prices, with trials',
      'Features, quotas and usage meters in one registry',
    ],
    related: ['custom-plans', 'checkout-trials', 'paywalls', 'attribution'],
    detail: {
      seoTitle: 'SaaS Plan & Entitlement Builder — Poily',
      seoDescription:
        'Define SaaS plans, tiers, prices, trials, features and usage limits once. Poily becomes the source of truth for your pricing page, checkout, product and marketing — on Stripe.',
      h1: 'Define your plans once. Everything else follows.',
      keyword: 'plans',
      intro:
        'Lines, tiers, prices, trials and limits — modeled once in Poily and read by your pricing page, checkout, product and marketing. Across every product in your portfolio, on Stripe.',
      standalone:
        'A real plan manager, not a spreadsheet. Model each product’s lines and tiers, set monthly, yearly, lifetime or per-seat prices, attach trials, and register every feature as a switch, a quota or a usage meter. Higher tiers inherit from lower ones, and plans move from draft to active to archived without breaking anyone already on them.',
      bullets: [
        'Lines and tiers with inheritance — define a feature once, every tier above gets it.',
        'Monthly, yearly, lifetime and per-seat pricing, with per-plan trial lengths.',
        'A feature registry: on/off features, quotas and usage meters.',
        'A limit policy per meter — block, route to sales, or declare an overage rate.',
      ],
      replaces: 'Hard-coded feature flags · plan-rules spreadsheets · in-house entitlement code',
      unified:
        'The difference: your plans aren’t trapped in billing. The same definition renders your pricing page, drives checkout, tells your product what each customer can use — and gives your marketing the one thing generic tools never have: who is on which plan, and what they’re worth.',
      featureSections: [
        {
          icon: ListTree,
          title: 'Lines and tiers that inherit',
          body: 'Organize your portfolio › product › line, then stack tiers. Each tier inherits everything below it, so adding a feature is one change, not five.',
        },
        {
          icon: Receipt,
          title: 'Every price model',
          body: 'Monthly, yearly and lifetime prices, per-seat pricing, and a trial length per plan — with a default plan for every line.',
        },
        {
          icon: Layers,
          title: 'One feature registry',
          body: 'Register every capability once — as a switch, a quota or a usage meter — and attach it to any plan with its own limit.',
        },
        {
          icon: ShieldAlert,
          title: 'Limits with a policy',
          body: 'Decide what happens at the cap for each meter — block, route the customer to sales, or declare a per-unit overage rate. The policy lives in Poily; your app enforces it. Billing an overage automatically is on the roadmap.',
        },
        {
          icon: RadioTower,
          title: 'A live pricing feed',
          body: 'Your plans publish as a live feed your site renders from. Edit a price in Poily and the pricing page updates — no deploy, no drift.',
        },
        {
          icon: RefreshCw,
          title: 'Synced to every product',
          body: 'Each product receives the plan catalog and each customer’s entitlements, so the app enforces exactly what was sold.',
        },
      ],
      comparison: {
        theirLabel: 'billing tool',
        rows: [
          { label: 'Prices, intervals and trials', them: true, us: true },
          { label: 'Checkout and subscriptions', them: true, us: true },
          { label: 'Features, quotas and usage limits per plan', them: false, us: true },
          { label: 'Tiers that inherit features', them: false, us: true },
          { label: 'Pricing page rendered live from your plans', them: false, us: true },
          { label: 'Plans across a multi-product portfolio', them: false, us: true },
          { label: 'Marketing segmented by plan', them: false, us: true },
          { label: 'Revenue attributed by plan', them: false, us: 'next' },
        ],
      },
      faq: [
        {
          q: 'Does Poily replace Stripe?',
          a: 'No — Poily runs on Stripe. Stripe moves the money; Poily owns the plans, entitlements and limits on top, and connects them to the marketing that sells them.',
        },
        {
          q: 'Do I have to rebuild how my app checks access?',
          a: 'No. Poily defines what each plan includes and syncs every customer’s entitlements to your product; your app keeps enforcing them where it already does — it just stops hard-coding the rules.',
        },
        {
          q: 'Can I run several products from one account?',
          a: 'Yes. Plans are organized by portfolio › product › line, so each product keeps its own lines and tiers while sharing one customer record and one place to manage them.',
        },
        {
          q: 'What happens when a customer hits a limit?',
          a: 'You choose per meter: block, route the customer to sales, or declare a per-unit overage rate. The policy lives in Poily and your app enforces it where it already checks access. Poily enforces AI credits itself: today it blocks at the ceiling or points the customer to sales. When an account uses up its AI credits, Poily automatically routes it to sales as a candidate for your team to pick up. Billing an overage automatically is on the roadmap. Unlimited is a first-class value, not a big number.',
        },
        {
          q: 'How does my pricing page stay in sync?',
          a: 'It renders from a live feed of your plans. Change a price or a limit in Poily and the page follows — the same feed powers the pricing page on this site.',
        },
      ],
    },
  },
  {
    slug: 'attribution',
    name: 'Marketing-to-revenue attribution',
    group: 'closed-loop',
    icon: Repeat,
    card: 'Capture every touch from first visit to lead on one customer record. Following it through to subscription and MRR is coming next.',
    points: [
      'Source, campaign and referrer captured automatically',
      'First and latest touch on every customer',
      'Lead funnel and campaign-performance reports',
    ],
    related: ['analytics', 'crm-segmentation', 'plans-entitlements'],
    detail: {
      seoTitle: 'Marketing-to-Revenue Attribution for SaaS — Poily',
      seoDescription:
        'Capture source, campaign, referrer and first and latest touch on every customer automatically — with lead-funnel and campaign reports, and revenue attribution coming next.',
      h1: 'Know where every customer really came from.',
      keyword: 'came from',
      intro:
        'Every touch — email, page, form, post — lands on one customer record, with first and latest touch kept side by side. Following it on through trial and subscription to MRR is coming next.',
      standalone:
        'Source capture without the busywork. Poily records all five UTM parameters, the referrer, the placement and the post a visitor came from, then keeps first and latest touch on every contact. Reports show where leads come from, how they move through the funnel and which campaigns perform.',
      bullets: [
        'All five UTM parameters, referrer and landing placement — captured automatically.',
        'First touch and latest touch kept on every customer.',
        'Source, funnel and campaign-performance reports out of the box.',
      ],
      replaces: 'UTM spreadsheets · stitched GA + CRM + billing exports · attribution add-ons',
      unified:
        'The difference: attribution lives on the same customer record as your plans. Today it follows people from first touch to lead. Because Poily also holds each account’s plan and price, the next step is measuring the subscription itself — where marketing tools stop at the lead and analytics tools stop at the session.',
      featureSections: [
        {
          icon: Link2,
          title: 'Automatic source capture',
          body: 'UTMs, referrer, placement and originating post are recorded on every form fill and signup — no hidden fields to maintain.',
        },
        {
          icon: MousePointerClick,
          title: 'First and latest touch',
          body: 'Know what first brought a customer in and what brought them back — both kept on the same record, side by side.',
        },
        {
          icon: Filter,
          title: 'Funnel to subscription',
          body: 'Visit to lead to signup to trial to paid — one funnel, per product line, with drop-off at every step. The funnel runs today as far as the lead and the email click; carrying it through trial to paid is coming next.',
          availability: 'next',
        },
        {
          icon: Megaphone,
          title: 'Campaign performance',
          body: 'Compare campaigns and channels on the leads and signups they produced — not on opens and clicks. Subscriptions per campaign are coming next.',
        },
        {
          icon: DollarSign,
          title: 'Revenue by source',
          body: 'Because the subscription sits on a Poily plan, every source and campaign rolls up to the MRR it created. Being built now, and closer than it sounds: Poily already holds the plan each account is on and what that plan costs, so committed MRR is a reporting view away. Collected revenue — after discounts, proration, tax and failed charges — reads from your billing provider, which stays yours.',
          availability: 'next',
        },
        {
          icon: Users,
          title: 'Act on it',
          body: 'Turn a source into a live segment — everyone whose first or latest touch came from it — and mail it from a campaign. Segments by campaign fill in as campaign-tagged traffic arrives. Targeting segments from other channels is on the roadmap.',
        },
      ],
      comparison: {
        theirLabel: 'analytics tool',
        rows: [
          { label: 'UTM and referrer capture', them: true, us: true },
          { label: 'Traffic and campaign reports', them: true, us: true },
          { label: 'First and latest touch on the customer record', them: false, us: true },
          { label: 'Funnel through trial to subscription', them: false, us: 'next' },
          { label: 'Revenue by source, on your real plans', them: false, us: 'next' },
          { label: 'Segments you can market to directly', them: false, us: true },
        ],
      },
      faq: [
        {
          q: 'Do I need to add tracking fields to my forms?',
          a: 'No. Poily forms and pages capture UTMs, referrer and placement automatically, and attach them to the customer record.',
        },
        {
          q: 'First touch or last touch?',
          a: 'Both. Poily keeps the first and the latest touch on every customer, so you can see what opened the door and what closed it.',
        },
        {
          q: 'How does Poily know the revenue?',
          a: 'Not yet. Poily already holds each account’s plan and its price, so committed revenue by source is a reporting view away — no CSV joins between your CRM and billing. It is coming next.',
        },
        {
          q: 'Does it replace Google Analytics?',
          a: 'It answers a different question. Web analytics counts sessions; Poily follows people from first touch to paying customer. Many teams keep both.',
        },
        {
          q: 'Does it work across several products?',
          a: 'Yes. Attribution is tracked per product line, and rolls up across your whole portfolio on one record.',
        },
      ],
    },
  },
  {
    slug: 'checkout-trials',
    name: 'Checkout on Stripe',
    group: 'monetization',
    icon: CreditCard,
    card: 'Checkout links straight from your plan catalog — prices and intervals exactly as you defined them, on your own Stripe.',
    points: [
      'Stripe Checkout links generated from your plans',
      'Subscriptions and invoices kept in sync from Stripe',
      'Free trials at checkout, length set per plan — coming next',
    ],
    related: ['plans-entitlements', 'billing-portal'],
  },
  {
    slug: 'billing-portal',
    availability: 'next',
    name: 'Branded billing portal',
    group: 'monetization',
    icon: Receipt,
    card: 'A self-serve billing portal on your brand — plans, upgrades, payment methods and invoices.',
    points: [
      'Customers upgrade, downgrade and update cards themselves',
      'Shows the same plans your pricing page does',
      'Styled by your brand kit, not a generic checkout skin',
    ],
    related: ['checkout-trials', 'paywalls'],
  },
  {
    slug: 'paywalls',
    availability: 'roadmap',
    name: 'Paywalls & upgrade prompts',
    group: 'monetization',
    icon: Lock,
    card: 'Turn a limit into an upgrade — prompts that know the plan, the usage and the next tier.',
    points: [
      'Prompts triggered by real limits, not guesswork',
      'Show the next tier with its live price',
      'Every upgrade attributed to the prompt that drove it',
    ],
    related: ['plans-entitlements', 'pricing-experiments'],
  },
  {
    slug: 'pricing-experiments',
    availability: 'roadmap',
    name: 'Pricing experiments',
    group: 'monetization',
    icon: FlaskConical,
    card: 'Test prices, packaging and trial lengths — measured in revenue, not clicks.',
    points: [
      'A/B test pricing pages and plan packaging',
      'Compare trial-to-paid and MRR by variant',
      'Promote the winner to your live plans in one step',
    ],
    related: ['plans-entitlements', 'analytics'],
  },
  {
    slug: 'custom-plans',
    name: 'Custom plans & quotes',
    group: 'monetization',
    icon: Handshake,
    card: 'When a customer outgrows self-serve: a custom plan from your own registry, sent as a quote they open in a live deal room.',
    points: [
      'Custom plans drafted from any plan, inheritance intact',
      'A live deal room per quote, with chat and resources beside it',
      'Deals and quotes live on the same account record',
    ],
    related: ['plans-entitlements', 'crm-segmentation', 'billing-portal'],
    detail: {
      seoTitle: 'Custom Plans, Quotes & Deal Rooms for SaaS — Poily',
      seoDescription:
        'Build custom SaaS pricing from your own feature registry and send it as a quote your customer opens in a live deal room — always current, with chat and resources beside it. No PDFs, no version chains.',
      h1: 'Custom plans and quotes, built from the plans you already have.',
      keyword: 'quotes',
      intro:
        'When a customer outgrows self-serve, draft a custom plan from your own feature registry and send it as a quote they open in a live deal room — always the current version, with chat and resources beside it.',
      standalone:
        'Start from any plan and duplicate it as a draft. Inheritance is preserved, so the draft resolves exactly like its source until you change the deltas. Attach it to a quote on the account, and the customer gets one stable link that always shows the current quote — update it and their link is already fresh.',
      bullets: [
        'Custom plans duplicated from any base plan, built from the same feature registry.',
        'One stable deal-room link per quote — always the current version, never v3-final.pdf.',
        'Chat and a resources panel beside the quote, so negotiation happens in place.',
        'The deal you cut for one customer never shows up on your pricing page.',
      ],
      replaces: 'Quote PDFs · pricing spreadsheets · email threads with v3-final attachments',
      unified:
        'The difference: the quote is built from your real plans. A custom plan is a draft of a registry plan, so its features and limits mean exactly what they mean everywhere else in Poily — and the quote sits on the same account record as the customer’s contacts and lifecycle stage. Where it is going: acceptance that provisions the plan automatically on every stack.',
      featureSections: [
        {
          icon: Layers,
          title: 'Drafts that inherit',
          body: 'Duplicate any plan as a custom draft. Inheritance is preserved, so it resolves exactly like its source until you edit the deltas — more seats, a higher quota, a feature switched on.',
        },
        {
          icon: Link2,
          title: 'A live deal room',
          body: 'Every quote gets a stable, shareable link that is always current. Change the quote and the customer’s link already shows it — nothing to re-send.',
        },
        {
          icon: MessagesSquare,
          title: 'Negotiate in place',
          body: 'A chat thread beside the quote for questions and pushback, and a resources panel for the docs, links and collateral that close the deal.',
        },
        {
          icon: Lock,
          title: 'Private by design',
          body: 'Draft and custom plans never reach the public plan catalog, so a price you agree with one customer never appears on your pricing page.',
        },
        {
          icon: Users,
          title: 'On the account record',
          body: 'Quotes attach to the account, alongside its contacts, lifecycle stage and sales-assisted motion — not in a separate sales tool.',
        },
        {
          icon: RefreshCw,
          title: 'Acceptance into provisioning',
          body: 'For products connected to Poily’s entitlement sync, acceptance kicks off provisioning. Other stacks provision by hand — Poily won’t switch on access it can’t verify. Automatic provisioning on every stack is on the roadmap.',
        },
      ],
      comparison: {
        theirLabel: 'quote tool',
        rows: [
          { label: 'Custom pricing and quotes', them: true, us: true },
          { label: 'A shareable quote link', them: true, us: true },
          { label: 'Quotes built from the same feature registry your app enforces', them: false, us: true },
          { label: 'Always-current link — no re-sent PDFs', them: true, us: true },
          { label: 'Chat and resources beside the quote', them: true, us: true },
          { label: 'Acceptance applies the plan as an entitlement grant', them: false, us: true },
          { label: 'Custom deals never leak to your pricing page', them: false, us: true },
        ],
      },
      faq: [
        {
          q: 'Shopping for CPQ?',
          a: 'This is the light version — custom plans from your own feature registry, a quote the customer opens as a live deal room, and none of the approval-chain machinery.',
        },
        {
          q: 'Will a custom deal show up on my pricing page?',
          a: 'No. Draft and custom plans never reach the public plan catalog, so your pricing page only ever shows the plans you have made active for everyone.',
        },
        {
          q: 'What happens when the customer accepts?',
          a: 'For products connected to Poily’s entitlement sync, acceptance kicks off provisioning. For other stacks, acceptance is recorded and you provision the plan yourself — Poily won’t switch on access it can’t verify. Automatic provisioning on every stack is on the roadmap.',
        },
        {
          q: 'Can the customer negotiate in the deal room?',
          a: 'Yes — there is a chat thread beside the quote, and a resources panel for anything they need to decide. When you revise the quote, the same link shows the new version.',
        },
        {
          q: 'Is there e-signature or an approval workflow?',
          a: 'Not today. The deal room is built for clarity rather than paperwork: one current quote, a conversation, and the resources around it.',
        },
      ],
    },
  },

  /* ───────────────────────────── Platform ───────────────────────────── */
  {
    slug: 'automation',
    name: 'Automation & lifecycle',
    group: 'platform',
    icon: Zap,
    card: 'Journeys that react to what customers do — and to the plan they’re on.',
    points: [
      'Triggers on forms, new leads and tags (usage and plan-change triggers are on the roadmap)',
      'Email, delays and branching conditions in one flow',
      'Lifecycle suggestions on what to send next',
    ],
    related: ['crm-segmentation', 'paywalls'],
  },
  {
    slug: 'crm-segmentation',
    name: 'CRM & segmentation',
    group: 'platform',
    icon: Users,
    card: 'One record per customer — contacts, accounts, pipeline and the plan they pay for.',
    points: [
      'Contacts, accounts, notes and pipeline in one place',
      'Lead scoring, lifecycle stage and consent on every contact',
      'Export and erase requests handled for you',
    ],
    related: ['attribution', 'automation'],
  },
  {
    slug: 'analytics',
    name: 'Analytics & reporting',
    group: 'platform',
    icon: BarChart3,
    card: 'One source of truth across every product and every channel.',
    points: [
      'Lead, funnel and campaign dashboards',
      'Per-line and portfolio-wide lead and campaign views',
      'AI usage and spend, tracked to the credit',
    ],
    related: ['attribution', 'pricing-experiments'],
  },
  {
    slug: 'integrations-api',
    name: 'Integrations & API',
    group: 'platform',
    icon: Plug,
    card: 'Plans, entitlements and usage available to your product, your stack and your agents.',
    points: [
      'Entitlements and usage over API',
      'Stripe and email-provider webhooks built in',
      'Bring your own email and AI providers',
    ],
    related: ['plans-entitlements', 'automation'],
  },
]

export const capabilityBySlug = (slug: string) => CAPABILITIES.find((c) => c.slug === slug)
export const capabilitiesIn = (group: CapabilityGroup) => CAPABILITIES.filter((c) => c.group === group)

/** Link target for a capability: its own page when it has one, else its hub card. */
export const capabilityHref = (c: Capability) =>
  c.detail ? `/platform/${c.slug}` : `/platform#${c.slug}`

/** For footer + homepage links by slug. */
export const capabilityHrefBySlug = (slug: string) => {
  const c = capabilityBySlug(slug)
  return c ? capabilityHref(c) : '/platform'
}

