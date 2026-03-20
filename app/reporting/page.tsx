import Hero from '@/components/Hero'
import CTA from '@/components/CTA'
import { DocumentChartBarIcon, ChartBarIcon, EnvelopeIcon } from '@heroicons/react/24/outline'

export default function ReportingPage() {
  return (
    <>
      <Hero
        title="Reporting & Automation"
        subtitle="Get real-time reports and automated email delivery for complete visibility into your business performance."
        ctaText="Request Demo"
      />

      {/* Reporting & Automation Featured Section */}
      <div className="bg-gradient-to-b from-orange-50 to-white py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Advanced Reporting & Automated Insights
            </h2>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Our platform provides powerful reporting tools combined with automated email delivery, ensuring stakeholders always have access to the latest insights without manual effort.
            </p>
          </div>

          {/* Two Cards */}
          <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 lg:max-w-none lg:grid-cols-2">
            {/* Card 1: Billing Reports */}
            <div className="flex flex-col rounded-2xl bg-white p-8 shadow-lg ring-1 ring-gray-200 hover:shadow-xl transition-shadow">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
                  <DocumentChartBarIcon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">Billing Reports</h3>
              </div>
              <p className="mt-4 text-gray-600">Detailed financial and billing reports to track revenue accuracy and performance.</p>
              <div className="mt-6">
                <h4 className="text-sm font-semibold uppercase tracking-wide text-gray-500">Apps included</h4>
                <ul className="mt-3 space-y-2">
                  {[
                    'Variance Report (Draft vs Final)',
                    'Billing Analysis Report',
                    'Revenue Comparison Dashboard',
                    'Approval Status Report',
                    'TAT Reports',
                  ].map((app) => (
                    <li key={app} className="text-sm text-gray-700 flex items-center gap-2">
                      <span className="text-orange-500 text-xs">•</span>
                      {app}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-8">
                <a
                  href="/contact"
                  className="inline-flex w-full items-center justify-center rounded-md bg-orange-600 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-orange-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 transition-colors"
                >
                  Request Demo
                </a>
              </div>
            </div>

            {/* Card 2: Reporting Suite */}
            <div className="flex flex-col rounded-2xl bg-white p-8 shadow-lg ring-1 ring-gray-200 hover:shadow-xl transition-shadow">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
                  <ChartBarIcon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">Reporting Suite</h3>
              </div>
              <p className="mt-4 text-gray-600">Comprehensive reporting across campaigns, deals, revenue, and operations.</p>
              <div className="mt-6">
                <h4 className="text-sm font-semibold uppercase tracking-wide text-gray-500">Apps included</h4>
                <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {[
                    'Placement Delivery Report',
                    'Variance Report',
                    'LSMW Tracker',
                    'Deal Reconciliation Report',
                    'Advertiser Report',
                    'Telecast Detail Report',
                    'Discrepancy Report',
                    'Deal Consumption Report',
                    'Revenue Analysis Report',
                  ].map((app) => (
                    <li key={app} className="text-sm text-gray-700 flex items-center gap-2">
                      <span className="text-orange-500 text-xs">•</span>
                      {app}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-8">
                <a
                  href="/contact"
                  className="inline-flex w-full items-center justify-center rounded-md bg-orange-600 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-orange-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 transition-colors"
                >
                  Request Demo
                </a>
              </div>
            </div>
          </div>

          {/* Automated Email Strip */}
          <div className="mt-16 overflow-hidden rounded-2xl bg-gradient-to-r from-orange-600 to-orange-500 shadow-xl">
            <div className="px-6 py-12 sm:px-12 sm:py-16 lg:flex lg:items-center lg:justify-between">
              <div>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-white">
                    <EnvelopeIcon className="h-5 w-5" />
                  </div>
                  <span className="text-sm font-semibold uppercase tracking-wide text-white/90">Automated Feature</span>
                </div>
                <h3 className="mt-4 text-2xl font-bold text-white sm:text-3xl">Automated Daily Email Reports</h3>
                <p className="mt-2 text-lg text-white/90 max-w-2xl">
                  Schedule and receive reports directly in your inbox with fully automated email delivery. Stay updated with daily insights without logging into the platform.
                </p>
              </div>
              <div className="mt-6 lg:mt-0 lg:ml-10">
                <a
                  href="/contact"
                  className="inline-flex items-center rounded-md bg-white px-6 py-3 text-base font-semibold text-orange-600 shadow-sm hover:bg-gray-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white transition-colors"
                >
                  Learn more
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Optional: Keep DashboardPreview? Could add here if needed */}
      {/* <DashboardPreview /> */}

      <CTA />
    </>
  )
}