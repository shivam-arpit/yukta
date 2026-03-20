'use client'

import {
  ChartBarIcon,
  CurrencyDollarIcon,
  ClockIcon,
  EyeSlashIcon,
  CheckCircleIcon,
  XCircleIcon,
  BoltIcon,
  DocumentTextIcon,
  UserGroupIcon,
  ArrowPathIcon,
} from '@heroicons/react/24/outline'

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-orange-600 via-orange-500 to-amber-500 py-20 lg:py-28">
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Stop Losing Revenue in Media Operations
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-orange-100">
            Manage campaigns, track billing, eliminate discrepancies, and automate reporting — all in one unified platform.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="/contact"
              className="rounded-md bg-white px-6 py-3 text-base font-semibold text-orange-600 shadow-lg hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white transition transform hover:scale-105"
            >
              Request Demo
            </a>
            <a
              href="#how-it-works"
              className="rounded-md border border-white px-6 py-3 text-base font-semibold text-white hover:bg-white/10 transition"
            >
              See How It Works
            </a>
          </div>
          <p className="mt-8 text-sm font-medium text-orange-200 tracking-wider">
            Campaign → Billing → Revenue → Reports → AI → All Connected
          </p>
        </div>
      </section>

      {/* Problem Section */}
      <section className="bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Where Most Media Companies Struggle
            </h2>
          </div>
          <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-6 sm:grid-cols-2 lg:max-w-none lg:grid-cols-4">
            {/* Card 1 */}
            <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200 hover:shadow-lg transition">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
                <ChartBarIcon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-gray-900">Campaign data scattered</h3>
              <p className="mt-2 text-sm text-gray-600">
                Spreadsheets, emails, and manual updates cause confusion and errors.
              </p>
            </div>
            {/* Card 2 */}
            <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200 hover:shadow-lg transition">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
                <CurrencyDollarIcon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-gray-900">Revenue mismatch issues</h3>
              <p className="mt-2 text-sm text-gray-600">
                Discrepancies between booked, delivered, and billed revenue.
              </p>
            </div>
            {/* Card 3 */}
            <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200 hover:shadow-lg transition">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
                <ClockIcon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-gray-900">Manual reporting delays</h3>
              <p className="mt-2 text-sm text-gray-600">
                Reports take days to compile, leaving stakeholders in the dark.
              </p>
            </div>
            {/* Card 4 */}
            <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200 hover:shadow-lg transition">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
                <EyeSlashIcon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-gray-900">No real-time visibility</h3>
              <p className="mt-2 text-sm text-gray-600">
                Can't see campaign performance or revenue until it's too late.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="bg-gray-50 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              We Solve This Completely
            </h2>
          </div>
          <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-6 sm:grid-cols-2 lg:max-w-none lg:grid-cols-4">
            <div className="flex flex-col items-start gap-2">
              <CheckCircleIcon className="h-6 w-6 text-orange-600" />
              <h3 className="text-lg font-semibold text-gray-900">Unified platform</h3>
              <p className="text-sm text-gray-600">All your media operations in one place.</p>
            </div>
            <div className="flex flex-col items-start gap-2">
              <CheckCircleIcon className="h-6 w-6 text-orange-600" />
              <h3 className="text-lg font-semibold text-gray-900">Real-time dashboards</h3>
              <p className="text-sm text-gray-600">Live visibility into campaigns and revenue.</p>
            </div>
            <div className="flex flex-col items-start gap-2">
              <CheckCircleIcon className="h-6 w-6 text-orange-600" />
              <h3 className="text-lg font-semibold text-gray-900">Automated reporting</h3>
              <p className="text-sm text-gray-600">Reports delivered automatically, no manual work.</p>
            </div>
            <div className="flex flex-col items-start gap-2">
              <CheckCircleIcon className="h-6 w-6 text-orange-600" />
              <h3 className="text-lg font-semibold text-gray-900">AI-powered workflows</h3>
              <p className="text-sm text-gray-600">Automate repetitive tasks with AI.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Before vs After Section */}
      <section className="bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Before vs After
            </h2>
          </div>
          <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 lg:max-w-none lg:grid-cols-2">
            {/* Before */}
            <div className="rounded-2xl bg-gray-100 p-8 ring-1 ring-gray-200">
              <div className="flex items-center gap-2 text-red-600">
                <XCircleIcon className="h-6 w-6" />
                <h3 className="text-xl font-semibold">Messy Workflows</h3>
              </div>
              <ul className="mt-6 space-y-3 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-red-500">✗</span>
                  <span>Campaign data in scattered spreadsheets</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500">✗</span>
                  <span>Endless email chains for approvals</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500">✗</span>
                  <span>Manual billing and reconciliation</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500">✗</span>
                  <span>Reports take days to compile</span>
                </li>
              </ul>
            </div>
            {/* After */}
            <div className="rounded-2xl bg-orange-50 p-8 ring-1 ring-orange-200">
              <div className="flex items-center gap-2 text-orange-600">
                <CheckCircleIcon className="h-6 w-6" />
                <h3 className="text-xl font-semibold">Our Platform</h3>
              </div>
              <ul className="mt-6 space-y-3 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-orange-500">✓</span>
                  <span>Unified dashboard for all campaigns</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-500">✓</span>
                  <span>Automated billing and reconciliation</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-500">✓</span>
                  <span>Real-time revenue tracking</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-500">✓</span>
                  <span>Automated reports delivered daily</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-500">✓</span>
                  <span>AI that flags discrepancies instantly</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Live System Section */}
      <section className="bg-gray-50 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Your Business, Running in Real-Time
            </h2>
          </div>
          <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-6 sm:grid-cols-2 lg:max-w-none lg:grid-cols-4">
            <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200 hover:shadow-lg transition">
              <ArrowPathIcon className="h-8 w-8 text-orange-600" />
              <p className="mt-4 text-2xl font-bold text-gray-900">$2.4M</p>
              <p className="text-sm text-gray-600">Revenue MTD</p>
              <span className="mt-2 inline-block rounded-full bg-green-100 px-2 py-0.5 text-xs text-green-700">+23%</span>
            </div>
            <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200 hover:shadow-lg transition">
              <ChartBarIcon className="h-8 w-8 text-orange-600" />
              <p className="mt-4 text-2xl font-bold text-gray-900">87</p>
              <p className="text-sm text-gray-600">Active campaigns</p>
              <span className="mt-2 inline-block rounded-full bg-blue-100 px-2 py-0.5 text-xs text-blue-700">12 ending soon</span>
            </div>
            <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200 hover:shadow-lg transition">
              <DocumentTextIcon className="h-8 w-8 text-orange-600" />
              <p className="mt-4 text-2xl font-bold text-gray-900">5</p>
              <p className="text-sm text-gray-600">Reports sent today</p>
              <span className="mt-2 inline-block rounded-full bg-purple-100 px-2 py-0.5 text-xs text-purple-700">auto-delivered</span>
            </div>
            <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200 hover:shadow-lg transition">
              <BoltIcon className="h-8 w-8 text-orange-600" />
              <p className="mt-4 text-2xl font-bold text-gray-900">3</p>
              <p className="text-sm text-gray-600">AI tasks created</p>
              <span className="mt-2 inline-block rounded-full bg-orange-100 px-2 py-0.5 text-xs text-orange-700">discrepancy alerts</span>
            </div>
          </div>
        </div>
      </section>

      {/* Why Us Section */}
      <section className="bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Why Media Companies Choose Us
            </h2>
          </div>
          <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-6 sm:grid-cols-2 lg:max-w-none lg:grid-cols-4">
            <div className="flex flex-col items-start gap-2">
              <UserGroupIcon className="h-6 w-6 text-orange-600" />
              <h3 className="text-lg font-semibold text-gray-900">Built for media workflows</h3>
              <p className="text-sm text-gray-600">Designed for how media companies actually operate.</p>
            </div>
            <div className="flex flex-col items-start gap-2">
              <CurrencyDollarIcon className="h-6 w-6 text-orange-600" />
              <h3 className="text-lg font-semibold text-gray-900">Handles revenue complexity</h3>
              <p className="text-sm text-gray-600">Manage complex billing and revenue recognition.</p>
            </div>
            <div className="flex flex-col items-start gap-2">
              <ChartBarIcon className="h-6 w-6 text-orange-600" />
              <h3 className="text-lg font-semibold text-gray-900">Strong reporting</h3>
              <p className="text-sm text-gray-600">Real-time dashboards and automated reports.</p>
            </div>
            <div className="flex flex-col items-start gap-2">
              <BoltIcon className="h-6 w-6 text-orange-600" />
              <h3 className="text-lg font-semibold text-gray-900">AI automation</h3>
              <p className="text-sm text-gray-600">AI agents that flag issues and automate tasks.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-gradient-to-r from-orange-600 to-orange-500 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            See Where Your Revenue Is Being Lost
          </h2>
          <div className="mt-10">
            <a
              href="/contact"
              className="rounded-md bg-white px-6 py-3 text-base font-semibold text-orange-600 shadow-lg hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white transition transform hover:scale-105 inline-block"
            >
              Request Demo
            </a>
          </div>
        </div>
      </section>
    </>
  )
}