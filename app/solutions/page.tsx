import Hero from '@/components/Hero'
import CTA from '@/components/CTA'
import {
  ChartBarIcon,
  CurrencyDollarIcon,
  UserGroupIcon,
  DocumentChartBarIcon,
  CpuChipIcon,
  BuildingOffice2Icon,
  NewspaperIcon,
  MegaphoneIcon,
  GlobeAltIcon,
  SparklesIcon,
} from '@heroicons/react/24/outline'

const useCases = [
  {
    title: 'Advertising Campaign Management',
    description: 'Manage campaigns, track performance, and optimize delivery using unified dashboards.',
    icon: ChartBarIcon,
  },
  {
    title: 'Revenue & Billing Optimization',
    description: 'Track revenue, manage billing workflows, and reduce discrepancies with automated systems.',
    icon: CurrencyDollarIcon,
  },
  {
    title: 'CRM for Media Sales',
    description: 'Manage advertisers, agencies, and sales pipelines in one centralized CRM.',
    icon: UserGroupIcon,
  },
  {
    title: 'Reporting & Analytics',
    description: 'Gain real-time insights into campaigns, revenue, and operations through advanced dashboards.',
    icon: DocumentChartBarIcon,
  },
  {
    title: 'AI-Powered Automation',
    description: 'Automate communication, reporting, and workflows using intelligent AI agents.',
    icon: CpuChipIcon,
  },
]

const caseStudies = [
  {
    company: 'Digital Publisher • MediaCo',
    problem: 'Manual campaign tracking across spreadsheets led to delays and revenue leakage.',
    solution: 'Implemented unified ad operations dashboard with automated billing and reconciliation.',
    result: '30% increase in operational efficiency, 50% faster reporting, and 20% revenue growth.',
  },
  {
    company: 'Media Agency • AdVantage',
    problem: 'Fragmented CRM and reporting tools made it hard to track client performance.',
    solution: 'Deployed integrated CRM with campaign reporting and AI-driven insights.',
    result: '40% time saved on client reporting, improved client retention by 25%.',
  },
  {
    company: 'AdTech Platform • AdStream',
    problem: 'Complex billing processes and lack of real‑time revenue visibility.',
    solution: 'Automated invoicing and implemented real‑time revenue dashboards.',
    result: 'Reduced billing errors by 90%, increased revenue transparency.',
  },
]

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'Ad Operations Manager',
    company: 'Digital Media Group',
    quote: 'The platform completely transformed how we manage campaigns and reporting. The automation and dashboards saved us hours every day.',
  },
  {
    name: 'Michael Chen',
    role: 'Head of Sales',
    company: 'AdVantage Media',
    quote: 'Having all our advertiser data in one place with real‑time insights has been a game changer for our sales team.',
  },
  {
    name: 'Priya Patel',
    role: 'Finance Director',
    company: 'Publishers Daily',
    quote: 'Billing and reconciliation used to take days. Now it’s automated and accurate – we finally trust our revenue numbers.',
  },
]

const industries = [
  { name: 'Digital Publishers', icon: NewspaperIcon },
  { name: 'AdTech Platforms', icon: MegaphoneIcon },
  { name: 'Media Agencies', icon: BuildingOffice2Icon },
  { name: 'Advertising Networks', icon: GlobeAltIcon },
  { name: 'Content Platforms', icon: SparklesIcon },
]

export default function SolutionsPage() {
  return (
    <>
      <Hero
        title="Solutions Built for Media Businesses"
        subtitle="Discover how our platform helps media companies streamline operations, optimize revenue, and scale efficiently."
        ctaText="Request Demo"
      />

      {/* Use Cases Section */}
      <div className="bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              How We Solve Real Problems
            </h2>
          </div>
          <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 sm:mt-20 lg:max-w-none lg:grid-cols-3">
            {useCases.map((useCase) => (
              <div
                key={useCase.title}
                className="flex flex-col rounded-2xl bg-white p-8 shadow-sm ring-1 ring-gray-200 hover:shadow-lg transition-shadow"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
                  <useCase.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-6 text-lg font-semibold text-gray-900">{useCase.title}</h3>
                <p className="mt-2 text-base text-gray-600">{useCase.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Case Studies Section */}
      <div className="bg-gray-50 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Case Studies
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Real results from media companies using our platform.
            </p>
          </div>
          <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 lg:max-w-none lg:grid-cols-3">
            {caseStudies.map((study, index) => (
              <div key={index} className="flex flex-col rounded-2xl bg-white p-8 shadow-sm ring-1 ring-gray-200 hover:shadow-lg transition">
                <p className="text-sm font-semibold text-orange-600">{study.company}</p>
                <div className="mt-4">
                  <h4 className="text-sm font-semibold text-gray-900">Problem</h4>
                  <p className="mt-1 text-sm text-gray-600">{study.problem}</p>
                </div>
                <div className="mt-4">
                  <h4 className="text-sm font-semibold text-gray-900">Solution</h4>
                  <p className="mt-1 text-sm text-gray-600">{study.solution}</p>
                </div>
                <div className="mt-4">
                  <h4 className="text-sm font-semibold text-gray-900">Result</h4>
                  <p className="mt-1 text-sm text-gray-600">{study.result}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              What Our Clients Say
            </h2>
          </div>
          <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 lg:max-w-none lg:grid-cols-3">
            {testimonials.map((testimonial) => (
              <div key={testimonial.name} className="flex flex-col rounded-2xl bg-white p-8 shadow-sm ring-1 ring-gray-200 hover:shadow-lg transition">
                <p className="text-base italic text-gray-600">"{testimonial.quote}"</p>
                <div className="mt-6">
                  <p className="font-semibold text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-gray-500">{testimonial.role}, {testimonial.company}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Industry Solutions Section */}
      <div className="bg-gray-50 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Built for Media & Advertising Ecosystem
            </h2>
          </div>
          <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-6 sm:grid-cols-2 lg:max-w-none lg:grid-cols-5">
            {industries.map((industry) => (
              <div key={industry.name} className="flex flex-col items-center text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-orange-100 text-orange-600">
                  <industry.icon className="h-8 w-8" />
                </div>
                <p className="mt-4 text-base font-medium text-gray-900">{industry.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Final CTA */}
      <div className="bg-gradient-to-r from-orange-600 to-orange-500">
        <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:flex lg:items-center lg:justify-between lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            See How It Works for Your Business
          </h2>
          <div className="mt-10 flex items-center gap-x-6 lg:mt-0 lg:flex-shrink-0">
            <a
              href="/contact"
              className="rounded-md bg-white px-4 py-3 text-sm font-semibold text-orange-600 shadow-lg hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white transition transform hover:scale-105"
            >
              Request Demo
            </a>
          </div>
        </div>
      </div>
    </>
  )
}