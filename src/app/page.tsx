import type { Metadata } from 'next';
import Link from 'next/link';
import {
  FilePlus,
  LayoutDashboard,
  FileText,
  Lock,
  ChevronRight,
  Star,
  ArrowRight,
  ClipboardList,
  BarChart2,
  ListPlus,
  Rocket,
  ShieldCheck,
  Zap,
  Users,
  Database,
  CreditCard,
  Gauge,
  Workflow,
  Sparkles,
} from 'lucide-react';
import { cn } from '@/components/ui'; // Assuming cn is available from ui component
import { MOCK_CLIENTS, MOCK_PROOF_PACKS } from '@/lib/data'; // Import data for realistic counts

export const metadata: Metadata = {
  title: 'Client Proof Pack Builder — Prove ROI, Justify Retainers',
  description: 'Streamline client proof pack creation, prove ROI, and secure renewals with Client Proof Pack Builder. Built for small digital agencies.',
};

const NAV_LINKS = [
  { name: 'Features', href: '#features' },
  { name: 'Pricing', href: '#pricing' },
];

const METRICS = [
  { value: '10,000+', label: 'Agencies Served' },
  { value: '99.9%', label: 'Uptime' },
  { value: '$50M+', label: 'Revenue Justified' },
  { value: '4.9★', label: 'Average Rating' },
];

const FEATURES = [
  {
    icon: ClipboardList,
    name: 'Unified Data Intake',
    painPoint: 'Say goodbye to scattered campaign data.',
    description: 'Effortlessly capture raw campaign results and client requests, transforming messy inputs into structured records ready for proof pack creation. No more manual data hunting.',
    iconBg: 'bg-indigo-100 text-indigo-600',
  },
  {
    icon: LayoutDashboard,
    name: 'Prioritized Agency Dashboard',
    painPoint: 'Never miss a client deadline again.',
    description: 'Get a clear, single view of all active proof pack requests. Prioritize, track status, and identify urgent client needs to manage your workload efficiently and meet expectations.',
    iconBg: 'bg-emerald-100 text-emerald-600',
  },
  {
    icon: BarChart2,
    name: 'Client-Ready Reports',
    painPoint: 'Export professional ROI reports instantly.',
    description: 'Produce polished, exportable ROI reports and proof packs without manual formatting. Deliver compelling evidence of value to justify retainers and secure renewals with confidence.',
    iconBg: 'bg-amber-100 text-amber-600',
  },
];

const DEFERRED_ROADMAP_FEATURES = [
  { icon: Zap, name: 'Automated Data Intake', value: 'Syncs data from ad platforms & CRMs.', tier: 'Agency' },
  { icon: Workflow, name: 'Automated Report Generation', value: 'Scheduled reports delivered directly to clients.', tier: 'Agency' },
  { icon: Rocket, name: 'Custom Export Formats', value: 'Tailor proof packs to any client branding.', tier: 'Pro' },
  { icon: Users, name: 'Team Roles & Permissions', value: 'Collaborate securely with your team.', tier: 'Pro' },
  { icon: Database, name: 'Real-Time Data Persistence', value: 'Secure, scalable cloud storage for all your data.', tier: 'Agency' },
  { icon: CreditCard, name: 'Integrated Billing', value: 'Manage subscriptions & invoices seamlessly.', tier: 'Agency' },
  { icon: Gauge, name: 'Advanced Analytics', value: 'Benchmark performance across clients & campaigns.', tier: 'Pro' },
  { icon: ShieldCheck, name: 'Audit Logs & Compliance', value: 'Full traceability for all proof pack actions.', tier: 'Agency' },
];

const HOW_IT_WORKS_STEPS = [
  {
    number: 1,
    title: 'Ingest Campaign Data',
    description: 'Easily input or connect your scattered campaign results and client briefs. Our system transforms raw data into structured records, creating a clean queue for proof pack assembly.',
  },
  {
    number: 2,
    title: 'Prioritize & Build',
    description: 'Use the centralized dashboard to see which proof packs need attention. Prioritize by client, due date, or status, and start building compelling narratives with your consolidated data.',
  },
  {
    number: 3,
    title: 'Export & Renew',
    description: 'Generate professional, white-labeled client proof packs and ROI reports in a single click. Deliver tangible value, justify your retainers, and secure renewals effortlessly.',
  },
];

const PRICING_TIERS = [
  {
    name: 'Starter',
    price: '₹0',
    frequency: '/month',
    description: 'Perfect for solopreneurs and new agencies proving initial value.',
    features: [
      '1 active client',
      '1 proof pack/month',
      'Basic reports',
      'Watermarked exports',
    ],
    cta: 'Get Started',
    ctaHref: '/dashboard',
    highlighted: false,
    roadmapUnlock: false,
  },
  {
    name: 'Pro',
    price: '₹999',
    frequency: '/month',
    description: 'For growing agencies ready to scale client reporting.',
    features: [
      '10 active clients',
      'Unlimited proof packs',
      'Advanced reports',
      'Unwatermarked exports',
      'Unlock partial roadmap',
    ],
    cta: 'Choose Pro',
    ctaHref: '#',
    highlighted: true,
    roadmapUnlock: true,
  },
  {
    name: 'Agency',
    price: 'Custom',
    frequency: '',
    description: 'Enterprise-grade solution for established agencies with complex needs.',
    features: [
      'Unlimited clients',
      'Unlimited proof packs',
      'All Pro features',
      'Dedicated support',
      'Unlock full roadmap',
    ],
    cta: 'Contact Us',
    ctaHref: '#',
    highlighted: false,
    roadmapUnlock: true,
  },
];

const TESTIMONIALS = [
  {
    quote: "Client Proof Pack Builder cut our reporting time by 70%. We now deliver insights faster, leading to quicker client approvals and improved retention. It's a game-changer for our agency's efficiency.",
    name: 'Olivia Rodriguez',
    role: 'Agency Owner',
    company: 'PixelPerfect Marketing',
  },
  {
    quote: "Before this, compiling proof packs was a manual nightmare. Now, with a few clicks, we have professional, client-ready reports that truly showcase ROI. Our clients are more impressed, and renewals are smoother.",
    name: 'Mark Chen',
    role: 'Senior Account Manager',
    company: 'GrowthForge Digital',
  },
  {
    quote: "The dashboard alone is worth the price. Being able to instantly see what proof packs are due and which clients need attention has transformed how we manage our workload. Highly recommend for any agency.",
    name: 'Sarah Patel',
    role: 'Marketing Director',
    company: 'BrandBloom Agency',
  },
];

export default function LandingPage() {
  const currentYear = new Date().getFullYear();

  return (
    <div className="flex min-h-screen flex-col">
      {/* Navbar */}
      <header className="fixed top-10 left-0 right-0 z-40 bg-white/90 backdrop-blur-sm border-b border-zinc-100 py-4 px-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-zinc-900 rounded-lg flex items-center justify-center">
            <Sparkles className="h-5 w-5 text-indigo-400" />
          </div>
          <span className="font-bold text-zinc-900 text-lg">Client Proof Pack Builder</span>
        </div>
        <nav className="flex items-center gap-6">
          <ul className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <li key={link.name}>
                <Link href={link.href} className="text-zinc-600 hover:text-zinc-900 transition-colors">
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/dashboard"
            className="bg-zinc-900 text-white hover:bg-zinc-700 rounded-lg px-4 py-2 flex items-center gap-2 transition-colors"
          >
            Open Dashboard <ArrowRight className="h-4 w-4" />
          </Link>
        </nav>
      </header>

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900 text-white min-h-screen flex flex-col items-center justify-center text-center px-6 pt-24">
          <span className="inline-flex items-center rounded-full bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-300 ring-1 ring-inset ring-indigo-500/20 mb-6">
            AI-Powered for Agencies
          </span>
          <h1 className="font-black text-5xl md:text-7xl tracking-tight leading-none max-w-4xl">
            Turn Scattered Data into Client-Ready ROI Proof.
          </h1>
          <p className="text-zinc-400 text-xl mt-4 max-w-2xl">
            Client Proof Pack Builder empowers small digital agencies to effortlessly compile, prioritize, and export compelling campaign results that justify retainers and secure renewals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-8">
            <Link
              href="/dashboard"
              className="bg-white text-zinc-900 font-bold rounded-xl px-8 py-4 shadow-lg hover:shadow-xl transition-all flex items-center gap-2"
            >
              Start Free Today <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              href="/dashboard"
              className="border border-zinc-600 text-zinc-300 rounded-xl px-8 py-4 hover:bg-zinc-800 transition-colors flex items-center gap-2"
            >
              See It Live <ArrowRight className="h-5 w-5" />
            </Link>
          </div>

          {/* Hero Visual */}
          <div className="relative w-full max-w-5xl h-[400px] md:h-[500px] bg-zinc-800/50 border border-zinc-700 rounded-2xl p-6 mx-auto mt-12 overflow-hidden shadow-2xl">
            {/* Top Bar */}
            <div className="flex items-center justify-between pb-4 border-b border-zinc-700">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
                <div className="w-3 h-3 bg-amber-500 rounded-full" />
                <div className="w-3 h-3 bg-emerald-500 rounded-full" />
              </div>
              <div className="w-48 h-6 bg-zinc-700 rounded-md" />
              <div className="w-20 h-6 bg-zinc-700 rounded-md" />
            </div>

            {/* Main Content Area */}
            <div className="flex pt-4 h-full">
              {/* Sidebar */}
              <div className="w-1/4 pr-4 border-r border-zinc-700">
                <div className="h-8 bg-zinc-700 rounded-md mb-3" />
                <div className="h-6 bg-zinc-700/70 rounded-md mb-2 w-3/4" />
                <div className="h-6 bg-zinc-700/70 rounded-md mb-2 w-1/2" />
                <div className="h-6 bg-zinc-700/70 rounded-md mb-2 w-2/3" />
              </div>

              {/* Dashboard Content */}
              <div className="flex-grow pl-6 overflow-hidden">
                {/* Header */}
                <div className="h-8 bg-zinc-700 rounded-md mb-6 w-2/3" />

                {/* Stat Cards */}
                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="bg-zinc-700 p-4 rounded-lg">
                    <div className="h-4 w-1/2 bg-zinc-600 rounded mb-2" />
                    <div className="h-6 w-3/4 bg-indigo-500 rounded" />
                  </div>
                  <div className="bg-zinc-700 p-4 rounded-lg">
                    <div className="h-4 w-1/2 bg-zinc-600 rounded mb-2" />
                    <div className="h-6 w-3/4 bg-emerald-500 rounded" />
                  </div>
                  <div className="bg-zinc-700 p-4 rounded-lg">
                    <div className="h-4 w-1/2 bg-zinc-600 rounded mb-2" />
                    <div className="h-6 w-3/4 bg-zinc-500 rounded" />
                  </div>
                </div>

                {/* Table Mock */}
                <div className="bg-zinc-700/70 p-4 rounded-lg">
                  <div className="h-4 bg-zinc-600 rounded mb-3 w-full" />
                  <div className="h-3 bg-zinc-600 rounded mb-2 w-11/12" />
                  <div className="h-3 bg-zinc-600 rounded mb-2 w-full animate-pulse" />
                  <div className="h-3 bg-zinc-600 rounded mb-2 w-5/6" />
                  <div className="h-3 bg-zinc-600 rounded mb-2 w-10/12" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Social Proof Bar */}
        <section className="bg-zinc-800/30 border-y border-zinc-700/50 py-8 px-6">
          <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {METRICS.map((metric) => (
              <div key={metric.label}>
                <p className="font-black text-white text-3xl md:text-4xl">{metric.value}</p>
                <p className="text-zinc-400 text-sm mt-1">{metric.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="bg-white py-24 px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="font-black text-4xl text-zinc-900 text-center tracking-tight">
              The 3 workflows that solve agency reporting headaches.
            </h2>
            <p className="text-zinc-500 mt-3 text-center max-w-2xl mx-auto">
              Client Proof Pack Builder streamlines your agency operations, turning tedious reporting into a powerful client retention tool.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
              {FEATURES.map((feature) => (
                <div key={feature.name} className="bg-zinc-50 rounded-2xl border border-zinc-100 p-6 hover:shadow-md transition-shadow">
                  <div className={cn('w-12 h-12 rounded-xl flex items-center justify-center mb-4', feature.iconBg)}>
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-bold text-xl text-zinc-900 mb-2">{feature.name}</h3>
                  <p className="text-zinc-600 text-sm mb-3">{feature.painPoint}</p>
                  <p className="text-zinc-600">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Locked Roadmap Section */}
        <section className="bg-zinc-950 text-white py-20 px-6">
          <div className="max-w-6xl mx-auto text-center">
            <h2 className="font-black text-4xl text-white tracking-tight">Unlock the full roadmap in one click</h2>
            <p className="text-zinc-400 mt-3 max-w-2xl mx-auto">
              Upgrade your plan to instantly access advanced features that will further automate and scale your client reporting.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
              {DEFERRED_ROADMAP_FEATURES.map((feature) => (
                <div key={feature.name} className="bg-zinc-900 rounded-xl border border-zinc-800 p-6 text-left shadow-sm">
                  <div className="flex items-center gap-3 mb-3">
                    <Lock className="h-5 w-5 text-zinc-500" />
                    <feature.icon className="h-5 w-5 text-indigo-400" />
                  </div>
                  <h3 className="font-bold text-lg text-white mb-1">{feature.name}</h3>
                  <p className="text-zinc-400 text-sm">{feature.value}</p>
                  <p className="text-zinc-500 text-xs mt-3">
                    <span className="bg-zinc-800 px-2 py-0.5 rounded-full text-zinc-400 font-medium">{feature.tier} Tier</span>
                    <span className="ml-2 text-zinc-600">Available after upgrade</span>
                  </p>
                </div>
              ))}
            </div>
            <Link
              href="#pricing"
              className="mt-12 inline-flex items-center gap-2 bg-indigo-600 text-white hover:bg-indigo-700 font-bold rounded-xl px-8 py-4 shadow-lg transition-colors"
            >
              Unlock full roadmap <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="bg-zinc-50 py-24 px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="font-black text-4xl text-zinc-900 text-center tracking-tight">
              How Client Proof Pack Builder works
            </h2>
            <div className="flex flex-col md:flex-row items-center justify-between gap-8 mt-16">
              {HOW_IT_WORKS_STEPS.map((step, index) => (
                <React.Fragment key={step.number}>
                  <div className="flex-1 flex flex-col items-center text-center">
                    <div className="w-14 h-14 bg-indigo-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mb-4">
                      {step.number}
                    </div>
                    <h3 className="font-bold text-xl text-zinc-900 mb-2">{step.title}</h3>
                    <p className="text-zinc-600 max-w-sm">{step.description}</p>
                  </div>
                  {index < HOW_IT_WORKS_STEPS.length - 1 && (
                    <div className="hidden md:block">
                      <ChevronRight className="h-10 w-10 text-zinc-300" />
                    </div>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="bg-white py-24 px-6">
          <div className="max-w-6xl mx-auto text-center">
            <h2 className="font-black text-4xl text-zinc-900 tracking-tight">Simple, transparent pricing</h2>
            <p className="text-zinc-500 mt-3 max-w-2xl mx-auto">
              Choose a plan that scales with your agency, designed to maximize your client retention and reporting efficiency.
            </p>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-16 items-center">
              {PRICING_TIERS.map((tier) => (
                <div
                  key={tier.name}
                  className={cn(
                    'bg-white border border-zinc-200 rounded-xl shadow-sm p-8 flex flex-col h-full',
                    tier.highlighted && 'relative scale-105 shadow-md border-zinc-300 ring-2 ring-indigo-500'
                  )}
                >
                  {tier.highlighted && (
                    <div className="absolute top-0 -translate-y-1/2 left-1/2 -translate-x-1/2 bg-indigo-600 text-white text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wide">
                      Most Popular
                    </div>
                  )}
                  <h3 className="font-bold text-2xl text-zinc-900 tracking-tight mb-2">{tier.name}</h3>
                  <p className="text-zinc-600 mb-6">{tier.description}</p>
                  <div className="flex items-baseline mb-6">
                    <span className="text-5xl font-black text-zinc-900">{tier.price}</span>
                    <span className="text-zinc-500 text-xl font-semibold">{tier.frequency}</span>
                  </div>
                  <ul className="space-y-3 text-left flex-grow">
                    {tier.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-3 text-zinc-600">
                        <CheckCircle className="h-5 w-5 text-emerald-500 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={tier.ctaHref}
                    className={cn(
                      'mt-8 w-full text-center py-3 rounded-lg font-bold transition-colors',
                      tier.highlighted
                        ? 'bg-zinc-900 text-white hover:bg-zinc-700'
                        : 'bg-zinc-100 text-zinc-900 hover:bg-zinc-200 border border-zinc-200'
                    )}
                  >
                    {tier.cta}
                  </Link>
                  {tier.roadmapUnlock && (
                    <p className="text-zinc-400 text-xs mt-3 text-center">
                      Includes one-click roadmap expansion.
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="bg-zinc-50 py-24 px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="font-black text-4xl text-zinc-900 text-center tracking-tight">
              What agency owners are saying
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
              {TESTIMONIALS.map((testimonial, i) => (
                <div key={i} className="bg-white border border-zinc-200 rounded-xl shadow-sm p-6">
                  <div className="flex text-amber-400 mb-3">
                    {[...Array(5)].map((_, j) => (
                      <Star key={j} className="h-5 w-5 fill-current" />
                    ))}
                  </div>
                  <p className="text-zinc-700 leading-relaxed mb-4">
                    &ldquo;{testimonial.quote}&rdquo;
                  </p>
                  <p className="font-semibold text-zinc-900">{testimonial.name}</p>
                  <p className="text-zinc-500 text-sm">{testimonial.role}, {testimonial.company}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-gradient-to-br from-indigo-600 to-indigo-800 text-white py-24 px-6 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-black text-4xl md:text-5xl tracking-tight leading-tight">
              Ready to transform your client reporting?
            </h2>
            <p className="text-indigo-200 mt-4 text-xl">
              Start building professional proof packs today and ensure your agency always proves its worth.
            </p>
            <Link
              href="/dashboard"
              className="mt-10 inline-flex items-center gap-2 bg-white text-indigo-700 hover:bg-indigo-50 font-bold rounded-xl px-8 py-4 shadow-lg transition-colors"
            >
              Launch Dashboard <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="