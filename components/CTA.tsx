import Link from 'next/link'

export default function CTA() {
  return (
    <div className="bg-gradient-to-r from-orange-600 to-orange-500">
      <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:flex lg:items-center lg:justify-between lg:px-8">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Ready to Transform Your Media Operations?
          </h2>
          <p className="mt-2 text-lg text-orange-100 max-w-xl">
            Discover how our CRM and reporting platform can help streamline your advertising workflows and unlock new revenue insights.
          </p>
        </div>
        <div className="mt-10 flex items-center gap-x-6 lg:mt-0 lg:flex-shrink-0">
          <Link
            href="/contact"
            className="rounded-md bg-white px-4 py-3 text-sm font-semibold text-orange-600 shadow-lg hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white transition transform hover:scale-105"
          >
            Request a Demo
          </Link>
          <Link href="/product" className="text-sm font-semibold leading-6 text-white flex items-center gap-1 hover:gap-2 transition-all">
            Learn more <span aria-hidden="true" className="text-lg">→</span>
          </Link>
        </div>
      </div>
    </div>
  )
}