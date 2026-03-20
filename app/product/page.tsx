import Hero from '@/components/Hero'
import CTA from '@/components/CTA'
import {
  ChatBubbleLeftRightIcon,
  UserGroupIcon,
  NewspaperIcon,
  ChartBarIcon,
  CurrencyDollarIcon,
  DocumentTextIcon,
  PresentationChartLineIcon,
  ShieldCheckIcon,
  BoltIcon,
  RocketLaunchIcon,
  Squares2X2Icon,
  Cog6ToothIcon,
  CheckCircleIcon,
  BuildingOffice2Icon,
  ArrowPathIcon,
  CircleStackIcon,
  EyeIcon,
} from '@heroicons/react/24/outline'

const bundles = [
  {
    title: 'Sarthi + AI Agents',
    description: 'AI-powered chat and automation system similar to ChatGPT with intelligent AI agents for workflow automation.',
    icon: ChatBubbleLeftRightIcon,
    apps: ['Sarthi Chat System', 'AI Agents'],
  },
  {
    title: 'Circulation Apps',
    description: 'Manage field operations, promoters, and retailer workflows efficiently.',
    icon: NewspaperIcon,
    apps: [
      'Promoter App',
      'House Dashboard',
      'Visit Dashboard',
      'Retailer Shop Dashboard',
      'Complaint Dashboard',
      'Promoter Lead Dashboard',
      'Pitched Product Dashboard',
      'Promotion Dashboard',
      'Retailer Promoter Dashboard',
      'Circulation Detailed Dashboard',
      'Sales Product Dashboard',
      'Try & Buy Product Dashboard',
      'Promoter Summary Dashboard',
      'Retailer Customer Dashboard',
    ],
  },
  {
    title: 'CRM Apps',
    description: 'End-to-end CRM system for managing leads, contacts, sales, and workflows.',
    icon: UserGroupIcon,
    apps: [
      'Lead Dashboard',
      'Contact Dashboard',
      'Organization Dashboard',
      'Product Dashboard',
      'Proposal Dashboard',
      'Approval Schema Dashboard',
      'Sales Funnel Dashboard',
      'Complaint Dashboard',
      'Print Sales Budgeting & Planning',
      'CRM Complaint Dashboard',
      'CRM Visit Dashboard',
      'Sales Targeting Dashboard',
    ],
  },
  {
    title: 'Ad Operations',
    description: 'Manage advertising campaigns, pricing, inventory, and revenue insights.',
    icon: ChartBarIcon,
    apps: [
      'Daily KPI Trends',
      'Unified Revenue Trends',
      'Campaign Insights Dashboard',
      'Unified Pricing Rules',
      'Unified Inventory',
      'Rate Card Management',
    ],
  },
  {
    title: 'Finance',
    description: 'Complete financial tracking, reconciliation, and reporting for media businesses.',
    icon: CurrencyDollarIcon,
    apps: [
      'Accounts Payable',
      'Demand Partner Receivables',
      '3rd Party Mapping Dashboard',
      '3P Statements Dashboard',
      'Discrepancy Tracker',
      'Association Dashboard',
      'Finance Audit Dashboard',
      'Platform Partner Dashboard',
      'Content Partner Dashboard',
      'Executive Dashboard',
      'Fill Rate Reporting Dashboard',
      'Rep Quota Reporting Dashboard',
      'Connect Association Dashboard',
      'Business Type Dashboard',
    ],
  },
  {
    title: 'Self Invoicing',
    description: 'Automated billing and invoicing workflows with tracking and dispute handling.',
    icon: DocumentTextIcon,
    apps: [
      'DSP Finance Billing Dashboard',
      'Platform Partner Billing Dashboard',
      'Content Partner Billing Dashboard',
      'Report Dashboard',
      'Payment Tracker',
      'Netsuite Customers Master Data Dashboard',
      'Dispute Management',
    ],
  },
  {
    title: 'Billing Reports',
    description: 'Detailed billing insights and reporting for financial accuracy.',
    icon: PresentationChartLineIcon,
    apps: [
      'Variance Report (Draft vs Final)',
      'Billing Analysis Report',
      'Revenue Comparison Dashboard',
      'Approval Status Report',
      'TAT Reports',
    ],
  },
  {
    title: 'Deal Management',
    description: 'Manage deals, campaigns, billing, and planning in one place.',
    icon: ShieldCheckIcon,
    apps: [
      'Deal Management',
      'Billing Management',
      'Invoice Stitching',
      'Tournament Planner',
      'Currency As Run Mapping Dashboard',
      'Promo Campaign Management',
      'Campaign Management',
    ],
  },
  {
    title: 'Payout Manager',
    description: 'Track bookings, playlists, and financial reconciliation.',
    icon: BoltIcon,
    apps: ['Booking Manager', 'Playlist Dashboard', 'Reconciliation Dashboard'],
  },
  {
    title: 'Campaign Management',
    description: 'Manage direct and in-house campaigns efficiently.',
    icon: RocketLaunchIcon,
    apps: ['Direct Campaign Management', 'In-House Campaign Management'],
  },
  {
    title: 'Audience Dashboard',
    description: 'Analyze audience behavior and campaign performance.',
    icon: EyeIcon,
    apps: ['Key Value Cohort', 'Campaign Performance Dashboard', 'Audience Dashboard'],
  },
  {
    title: 'Network',
    description: 'Monitor network performance and ROI.',
    icon: CircleStackIcon,
    apps: ['Network ROI Dashboard', 'Adspeed Dashboard'],
  },
  {
    title: 'YuktaOne Collection Workbench',
    description: 'Manage collections, transactions, and disputes efficiently.',
    icon: ArrowPathIcon,
    apps: [
      'Inbox Dashboard',
      'Cash App',
      'Customer Dashboard',
      'Transaction Dashboard',
      'Collection Dashboard',
      'Dispute Management',
    ],
  },
  {
    title: 'Custom Dashboards',
    description: 'Create and manage custom visualizations and dashboards.',
    icon: Squares2X2Icon,
    apps: ['Visualization Management', 'Dashboard Management'],
  },
  {
    title: 'Admin Apps',
    description: 'Centralized control panel for system management.',
    icon: Cog6ToothIcon,
    apps: ['Admin Panel'],
  },
  {
    title: 'Task Apps',
    description: 'Track tasks and daily team activities.',
    icon: CheckCircleIcon,
    apps: ['Task Dashboard', 'Daily Call Report Dashboard'],
  },
  {
    title: 'Sales 360',
    description: 'Complete sales performance tracking and targeting.',
    icon: BuildingOffice2Icon,
    apps: ['Sales Targeting Dashboard'],
  },
]

export default function ProductPage() {
  return (
    <>
      <Hero
        title="Unified Platform for Media Operations, CRM & Revenue Management"
        subtitle="A powerful, modular platform combining CRM, ad operations, finance, campaign management, and analytics for modern media businesses."
        ctaText="Request Demo"
      />

      {/* Platform Overview */}
      <div className="bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              All-in-One Media Business OS
            </h2>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              This platform is a bundled solution offering multiple applications across CRM, media operations, finance, billing, and analytics — enabling end-to-end business management in one place.
            </p>
          </div>
        </div>
      </div>

      {/* Product Bundles */}
      <div className="bg-gray-50 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Modular Bundles for Every Need
            </h2>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Choose the modules you need, or take the entire suite. Each bundle is packed with purpose-built apps.
            </p>
          </div>

          <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 lg:max-w-none lg:grid-cols-2 xl:grid-cols-3">
            {bundles.map((bundle) => (
              <div
                key={bundle.title}
                className="flex flex-col rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200 hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
                    <bundle.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">{bundle.title}</h3>
                </div>
                <p className="mt-4 text-sm text-gray-600">{bundle.description}</p>
                <div className="mt-6 flex-1">
                  <h4 className="text-xs font-semibold uppercase tracking-wide text-gray-500">Apps included</h4>
                  <div className="mt-3 max-h-48 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-gray-300">
                    <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
                      {bundle.apps.map((app) => (
                        <span key={app} className="text-sm text-gray-700 flex items-center gap-1">
                          <span className="text-orange-500 text-xs">•</span>
                          {app}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="mt-6">
                  <a
                    href="/contact"
                    className="inline-flex w-full items-center justify-center rounded-md bg-orange-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-orange-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 transition-colors"
                  >
                    Request Demo
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Why This Platform */}
      <div className="bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Why Media Companies Choose YuktaMedia
            </h2>
          </div>
          <dl className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 sm:mt-20 lg:max-w-none lg:grid-cols-3">
            <div className="flex flex-col items-start">
              <div className="rounded-lg bg-orange-100 p-3">
                <BoltIcon className="h-6 w-6 text-orange-600" />
              </div>
              <dt className="mt-4 font-semibold text-gray-900">All-in-one platform</dt>
              <dd className="mt-2 text-gray-600">No more switching between disconnected tools. Everything lives in one place.</dd>
            </div>
            <div className="flex flex-col items-start">
              <div className="rounded-lg bg-orange-100 p-3">
                <Squares2X2Icon className="h-6 w-6 text-orange-600" />
              </div>
              <dt className="mt-4 font-semibold text-gray-900">Modular bundles</dt>
              <dd className="mt-2 text-gray-600">Pick only what you need, or take the full suite. Scales with your business.</dd>
            </div>
            <div className="flex flex-col items-start">
              <div className="rounded-lg bg-orange-100 p-3">
                <ChartBarIcon className="h-6 w-6 text-orange-600" />
              </div>
              <dt className="mt-4 font-semibold text-gray-900">Real-time insights</dt>
              <dd className="mt-2 text-gray-600">Get instant visibility into revenue, campaigns, and operational performance.</dd>
            </div>
            <div className="flex flex-col items-start">
              <div className="rounded-lg bg-orange-100 p-3">
                <RocketLaunchIcon className="h-6 w-6 text-orange-600" />
              </div>
              <dt className="mt-4 font-semibold text-gray-900">Scalable architecture</dt>
              <dd className="mt-2 text-gray-600">Built to grow with you – from small teams to enterprise media groups.</dd>
            </div>
            <div className="flex flex-col items-start">
              <div className="rounded-lg bg-orange-100 p-3">
                <NewspaperIcon className="h-6 w-6 text-orange-600" />
              </div>
              <dt className="mt-4 font-semibold text-gray-900">Built for media workflows</dt>
              <dd className="mt-2 text-gray-600">Designed specifically for advertising, publishing, and media operations.</dd>
            </div>
            <div className="flex flex-col items-start">
              <div className="rounded-lg bg-orange-100 p-3">
                <ShieldCheckIcon className="h-6 w-6 text-orange-600" />
              </div>
              <dt className="mt-4 font-semibold text-gray-900">Enterprise-grade security</dt>
              <dd className="mt-2 text-gray-600">Your data is protected with role‑based access and compliance standards.</dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Final CTA */}
      <div className="bg-gradient-to-r from-orange-600 to-orange-500">
        <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:flex lg:items-center lg:justify-between lg:px-8">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Ready to Scale Your Media Business?
            </h2>
          </div>
          <div className="mt-10 flex items-center gap-x-6 lg:mt-0 lg:flex-shrink-0">
            <a
              href="/contact"
              className="rounded-md bg-white px-4 py-3 text-sm font-semibold text-orange-600 shadow-lg hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white transition transform hover:scale-105"
            >
              Request Demo
            </a>
            <a href="/product" className="text-sm font-semibold leading-6 text-white flex items-center gap-1 hover:gap-2 transition-all">
              Learn more <span aria-hidden="true" className="text-lg">→</span>
            </a>
          </div>
        </div>
      </div>
    </>
  )
}