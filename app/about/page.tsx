import Hero from '@/components/Hero'
import CTA from '@/components/CTA'
import { 
  BuildingOffice2Icon, 
  CogIcon, 
  ChartBarIcon, 
  RocketLaunchIcon,
  PuzzlePieceIcon,
  UserGroupIcon 
} from '@heroicons/react/24/outline'

const whyChooseUs = [
  {
    title: 'Built for Media Businesses',
    description: 'Designed specifically for advertising, publishing, and media companies — not a generic CRM.',
    icon: BuildingOffice2Icon,
  },
  {
    title: 'Customizable to Your Needs',
    description: 'Adapt workflows, fields, and reports to match your unique processes.',
    icon: CogIcon,
  },
  {
    title: 'Strong Focus on Data & Reporting',
    description: 'Real-time dashboards and analytics built for media performance metrics.',
    icon: ChartBarIcon,
  },
  {
    title: 'Faster Implementation',
    description: 'Get up and running in weeks, not months, with our streamlined onboarding.',
    icon: RocketLaunchIcon,
  },
  {
    title: 'Product + Customization Advantage',
    description: 'Enterprise-grade features with the flexibility of custom development.',
    icon: PuzzlePieceIcon,
  },
  {
    title: 'Dedicated Support',
    description: 'Your success manager and support team are always a message away.',
    icon: UserGroupIcon,
  },
]

export default function AboutPage() {
  return (
    <>
      <Hero
        title="About YuktaMedia"
        subtitle="We’re on a mission to modernize media operations through intuitive, secure, and customizable software."
        ctaText="Meet the team"
      />

      {/* About Us Section */}
      <div className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl mb-8">About Us</h2>
            
            <p className="text-lg text-gray-600 leading-8">
              YuktaMedia is a CRM and reporting platform built specifically for media and advertising companies. 
              We help digital publishers, ad tech firms, media agencies, and content platforms streamline their 
              operations, manage advertising relationships, and gain real‑time insights into revenue and performance.
            </p>

            <p className="mt-6 text-lg text-gray-600 leading-8">
              Our team combines deep expertise in data engineering, analytics, and workflow automation. We 
              understand the complexities of media operations — from campaign management to revenue reporting — 
              and we've built a platform that adapts to your unique needs.
            </p>

            <p className="mt-6 text-lg text-gray-600 leading-8">
              Our mission is simple: simplify media operations so you can focus on what matters — growing your 
              business and delivering value to your advertisers.
            </p>

            {/* Sub-sections */}
            <div className="mt-16 grid grid-cols-1 gap-12 sm:grid-cols-3">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">What We Do</h3>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-start gap-2">
                    <span className="text-orange-500 font-bold mt-0.5">•</span>
                    <span>CRM for media sales teams</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-orange-500 font-bold mt-0.5">•</span>
                    <span>Campaign and inventory management</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-orange-500 font-bold mt-0.5">•</span>
                    <span>Revenue analytics and reporting</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-orange-500 font-bold mt-0.5">•</span>
                    <span>Workflow automation tools</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-orange-500 font-bold mt-0.5">•</span>
                    <span>Custom integrations</span>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Our Approach</h3>
                <p className="text-gray-600">
                  We believe in flexibility. Instead of forcing you into rigid workflows, we build a platform 
                  that molds to your existing processes. Our team works alongside you to understand your 
                  business and tailor the system to your exact needs — without unnecessary complexity.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Our Vision</h3>
                <p className="text-gray-600">
                  To become the operating system for media businesses — unifying sales, operations, and 
                  analytics into one seamless experience. We envision a future where media companies can 
                  make data‑driven decisions instantly and scale without friction.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Why Choose Us Section */}
      <div className="bg-gray-50 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Why Choose Us</h2>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              We're not just another CRM. We're built for media, by people who understand your industry.
            </p>
          </div>

          <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-6 sm:mt-20 lg:max-w-none lg:grid-cols-3">
            {whyChooseUs.map((item) => (
              <div
                key={item.title}
                className="flex flex-col rounded-2xl bg-white p-8 shadow-sm ring-1 ring-gray-200 hover:shadow-lg hover:scale-105 transition-all duration-300"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
                  <item.icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-semibold leading-7 text-gray-900">{item.title}</h3>
                <p className="mt-2 text-base leading-6 text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <CTA />
    </>
  )
}