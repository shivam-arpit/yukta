import Link from 'next/link'

interface HeroProps {
  title: string
  subtitle: string
  ctaText?: string
  ctaLink?: string
  image?: React.ReactNode
}

export default function Hero({ title, subtitle, ctaText = 'Request Demo', ctaLink = '/contact', image }: HeroProps) {
  return (
    <div className="relative isolate overflow-hidden bg-gradient-to-br from-orange-600 via-orange-500 to-amber-600 pt-14">
      {/* Background decorative blobs */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-[calc(50%-30rem)] top-[-10rem] h-[40rem] w-[80rem] rounded-full bg-gradient-to-r from-orange-400 to-amber-300 opacity-20 blur-3xl" />
        <div className="absolute right-[calc(50%-30rem)] bottom-[-10rem] h-[40rem] w-[80rem] rounded-full bg-gradient-to-r from-amber-400 to-yellow-300 opacity-20 blur-3xl" />
      </div>
      <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:flex lg:items-center lg:gap-x-10 lg:px-8 lg:py-40">
        <div className="mx-auto max-w-2xl lg:mx-0 lg:flex-auto animate-fade-in-up">
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl">
            {title}
          </h1>
          <p className="mt-6 text-lg leading-8 text-gray-100">
            {subtitle}
          </p>
          <div className="mt-10 flex items-center gap-x-6">
            <Link
              href={ctaLink}
              className="rounded-md bg-white px-4 py-3 text-sm font-semibold text-orange-600 shadow-lg hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white transition transform hover:scale-105"
            >
              {ctaText}
            </Link>
            <Link href="/product" className="text-sm font-semibold leading-6 text-white flex items-center gap-1 hover:gap-2 transition-all">
              Explore Platform <span aria-hidden="true" className="text-lg">→</span>
            </Link>
          </div>
        </div>
        {image && (
          <div className="mt-16 sm:mt-24 lg:mt-0 lg:flex-shrink-0 lg:flex-grow animate-fade-in-up animation-delay-200">
            {image}
          </div>
        )}
      </div>
    </div>
  )
}