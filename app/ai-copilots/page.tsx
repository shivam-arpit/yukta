import Link from 'next/link'
import Hero from '@/components/Hero'
import CTA from '@/components/CTA'
import {
  ChatBubbleLeftRightIcon,
  EnvelopeIcon,
  CheckCircleIcon,
  ChartBarIcon,
  UserGroupIcon,
  MegaphoneIcon,
  SparklesIcon,
  CpuChipIcon,
  DocumentTextIcon,
  BellAlertIcon,
  MagnifyingGlassIcon,
} from '@heroicons/react/24/outline'

export default function AICopilotsPage() {
  return (
    <>
      <Hero
        title="AI Copilots for Smarter Media Operations"
        subtitle="Automate communication, reporting, sales workflows, and decision-making using intelligent AI assistants."
        ctaText="Request Demo"
      />

      {/* Sarthi AI Full-width Section */}
      <div className="bg-gradient-to-br from-orange-600 via-orange-500 to-amber-500 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center text-white">
            <div className="flex justify-center">
              <div className="rounded-full bg-white/20 p-4">
                <ChatBubbleLeftRightIcon className="h-12 w-12 text-white" />
              </div>
            </div>
            <h2 className="mt-8 text-3xl font-bold tracking-tight sm:text-4xl">
              Sarthi AI Chat System
            </h2>
            <p className="mt-6 text-lg leading-8 text-white/90">
              Sarthi is an AI-powered conversational system similar to ChatGPT designed for business workflows. 
              It allows teams to interact with data, generate insights, automate tasks, and control platform modules using natural language.
            </p>
            <div className="mt-10 grid grid-cols-1 gap-4 text-left sm:grid-cols-2">
              {[
                'Conversational AI interface',
                'Query reports and dashboards',
                'Generate summaries and insights',
                'Automate workflows using commands',
                'Integrated across CRM, Reporting, and Ad Operations',
              ].map((feature) => (
                <div key={feature} className="flex items-center gap-2">
                  <SparklesIcon className="h-5 w-5 flex-shrink-0 text-white" />
                  <span className="text-white/90">{feature}</span>
                </div>
              ))}
            </div>
            <div className="mt-10">
              <Link
                href="/contact"
                className="inline-flex items-center rounded-md bg-white px-6 py-3 text-base font-semibold text-orange-600 shadow-lg hover:bg-gray-100 transition-colors"
              >
                Request Demo
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* AI Agents Section */}
      <div className="bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              AI Agents for Every Workflow
            </h2>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              A collection of intelligent AI agents designed to automate repetitive tasks and enhance productivity.
            </p>
          </div>

          <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 lg:max-w-none lg:grid-cols-2 xl:grid-cols-3">
            {/* Category 1: Communication Agents */}
            <div className="rounded-2xl bg-gray-50 p-6 ring-1 ring-gray-200 hover:shadow-lg transition">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-100 text-orange-600">
                  <EnvelopeIcon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">Communication Agents</h3>
              </div>
              <p className="mt-2 text-sm text-gray-600">Automates communication and meeting workflows.</p>
              <ul className="mt-4 space-y-1">
                {['Email Agent', 'Reply Agent', 'Summarizer Agent', 'Meeting Agent', 'MOM Generator'].map((agent) => (
                  <li key={agent} className="text-sm text-gray-700 flex items-center gap-2">
                    <SparklesIcon className="h-4 w-4 text-orange-500" />
                    {agent}
                  </li>
                ))}
              </ul>
            </div>

            {/* Category 2: Productivity & Task Automation */}
            <div className="rounded-2xl bg-gray-50 p-6 ring-1 ring-gray-200 hover:shadow-lg transition">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-100 text-orange-600">
                  <CheckCircleIcon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">Productivity & Task Automation</h3>
              </div>
              <p className="mt-2 text-sm text-gray-600">Keeps teams organized and automates daily tasks.</p>
              <ul className="mt-4 space-y-1">
                {['Task Generation Agent', 'Reminder Agent', 'CRM Task Agent'].map((agent) => (
                  <li key={agent} className="text-sm text-gray-700 flex items-center gap-2">
                    <SparklesIcon className="h-4 w-4 text-orange-500" />
                    {agent}
                  </li>
                ))}
              </ul>
            </div>

            {/* Category 3: Business Intelligence Agents */}
            <div className="rounded-2xl bg-gray-50 p-6 ring-1 ring-gray-200 hover:shadow-lg transition">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-100 text-orange-600">
                  <ChartBarIcon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">Business Intelligence</h3>
              </div>
              <p className="mt-2 text-sm text-gray-600">Transforms raw data into meaningful insights.</p>
              <ul className="mt-4 space-y-1">
                {['Report Summarizer Agent', 'Revenue Prediction Agent', 'Anomaly Detection Agent', 'Report Narration Agent'].map((agent) => (
                  <li key={agent} className="text-sm text-gray-700 flex items-center gap-2">
                    <SparklesIcon className="h-4 w-4 text-orange-500" />
                    {agent}
                  </li>
                ))}
              </ul>
            </div>

            {/* Category 4: Sales & CRM Agents */}
            <div className="rounded-2xl bg-gray-50 p-6 ring-1 ring-gray-200 hover:shadow-lg transition">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-100 text-orange-600">
                  <UserGroupIcon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">Sales & CRM</h3>
              </div>
              <p className="mt-2 text-sm text-gray-600">Enhances sales performance and client management.</p>
              <ul className="mt-4 space-y-1">
                {['Lead Agent', 'Smart Follow-up Agent', 'Deal Recommendation Agent', 'Client Health Agent'].map((agent) => (
                  <li key={agent} className="text-sm text-gray-700 flex items-center gap-2">
                    <SparklesIcon className="h-4 w-4 text-orange-500" />
                    {agent}
                  </li>
                ))}
              </ul>
            </div>

            {/* Category 5: Media & Campaign Intelligence */}
            <div className="rounded-2xl bg-gray-50 p-6 ring-1 ring-gray-200 hover:shadow-lg transition">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-100 text-orange-600">
                  <MegaphoneIcon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">Media & Campaign Intelligence</h3>
              </div>
              <p className="mt-2 text-sm text-gray-600">Optimizes media campaigns and performance tracking.</p>
              <ul className="mt-4 space-y-1">
                {['Campaign Optimization Agent', 'Data Query Agent', 'News Comparator Agent'].map((agent) => (
                  <li key={agent} className="text-sm text-gray-700 flex items-center gap-2">
                    <SparklesIcon className="h-4 w-4 text-orange-500" />
                    {agent}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Highlight Banner */}
      <div className="bg-gradient-to-r from-orange-600 to-orange-500 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            From Data to Decisions — Powered by AI
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-white/90">
            Our AI Copilots not only analyze data but also take action — from generating reports and replies to creating tasks and optimizing campaigns automatically.
          </p>
        </div>
      </div>

      {/* Final CTA */}
      <div className="bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Experience AI-Driven Media Operations
          </h2>
          <div className="mt-10">
            <Link
              href="/contact"
              className="rounded-md bg-orange-600 px-6 py-3 text-base font-semibold text-white shadow-sm hover:bg-orange-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 transition-colors"
            >
              Request Demo
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}