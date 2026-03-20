import { ReactNode } from 'react'
import { 
  UserGroupIcon, 
  ChartBarIcon, 
  CogIcon, 
  ClockIcon,
  DocumentTextIcon,
  ShieldCheckIcon 
} from '@heroicons/react/24/outline'

interface Feature {
  name: string
  description: string
  icon: ReactNode
}

const features: Feature[] = [
  {
    name: 'Media CRM',
    description: 'Manage advertisers, agencies, and clients in one centralized CRM system built specifically for media sales teams.',
    icon: <UserGroupIcon className="h-6 w-6" />,
  },
  {
    name: 'Campaign Management',
    description: 'Track advertising campaigns, manage inventory, and streamline operations across teams.',
    icon: <ChartBarIcon className="h-6 w-6" />,
  },
  {
    name: 'Revenue Reporting',
    description: 'Get real-time insights into revenue performance, campaign metrics, and business growth.',
    icon: <DocumentTextIcon className="h-6 w-6" />,
  },
  {
    name: 'Workflow Automation',
    description: 'Automate repetitive processes and focus on scaling your media business.',
    icon: <CogIcon className="h-6 w-6" />,
  },
  {
    name: 'Customizable Platform',
    description: 'Adapt the CRM and reporting system to match your organization’s workflow.',
    icon: <ShieldCheckIcon className="h-6 w-6" />,
  },
  {
    name: 'Data & Analytics',
    description: 'Make better decisions with powerful reporting dashboards and performance analytics.',
    icon: <ChartBarIcon className="h-6 w-6" />,
  },
]

export default function Features() {
  return (
    <div className="py-24 sm:py-32 bg-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:text-center">
          <h2 className="text-base font-semibold leading-7 text-orange-600">Powerful Tools</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Powerful Tools for Media Businesses
          </p>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Everything you need to manage your media operations efficiently.
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-4xl">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-10 lg:max-w-none lg:grid-cols-2 lg:gap-y-16">
            {features.map((feature) => (
              <div key={feature.name} className="relative pl-16 group">
                <dt className="text-base font-semibold leading-7 text-gray-900">
                  <div className="absolute left-0 top-0 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 text-white shadow-lg group-hover:scale-110 transition-transform">
                    {feature.icon}
                  </div>
                  {feature.name}
                </dt>
                <dd className="mt-2 text-base leading-7 text-gray-600">{feature.description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  )
}