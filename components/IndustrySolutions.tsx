import Link from 'next/link'

const industries = [
  { name: 'Digital Publishers', icon: '📰' },
  { name: 'AdTech Companies', icon: '📊' },
  { name: 'Media Agencies', icon: '🏢' },
  { name: 'Advertising Networks', icon: '📡' },
  { name: 'Content Platforms', icon: '🎥' },
]

export default function IndustrySolutions() {
  return (
    <div className="py-24 sm:py-32 bg-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:text-center">
          <h2 className="text-base font-semibold leading-7 text-orange-600">Industries We Serve</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Designed for Media & Advertising Businesses
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
            {industries.map((industry) => (
              <div key={industry.name} className="flex flex-col items-center text-center group">
                <div className="text-5xl mb-4 bg-gradient-to-br from-orange-100 to-amber-100 p-6 rounded-full shadow-md group-hover:scale-110 transition-transform">
                  {industry.icon}
                </div>
                <dd className="text-lg font-semibold leading-7 text-gray-900">{industry.name}</dd>
                <dd className="mt-2 text-sm text-gray-600">Tailored solutions for your industry.</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  )
}