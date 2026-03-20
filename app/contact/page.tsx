import Hero from '@/components/Hero'
import CTA from '@/components/CTA'
import { EnvelopeIcon, PhoneIcon, MapPinIcon } from '@heroicons/react/24/outline'

export default function ContactPage() {
  return (
    <>
      <Hero
        title="Contact Us"
        subtitle="Get in touch to learn how YuktaMedia can transform your media operations. Our team is ready to help."
        ctaText="Request Demo"
      />

      {/* Contact Section */}
      <div className="bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-12 gap-y-16 lg:max-w-none lg:grid-cols-2">
            {/* Contact Information */}
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-gray-900">Let's talk</h2>
              <p className="mt-4 text-lg leading-8 text-gray-600">
                Have questions about our platform? Need a custom demo? Reach out to us and we'll get back to you within one business day.
              </p>
              <dl className="mt-10 space-y-4 text-base leading-7 text-gray-600">
                <div className="flex gap-x-4">
                  <dt className="flex-none">
                    <span className="sr-only">Email</span>
                    <EnvelopeIcon className="h-7 w-6 text-orange-600" aria-hidden="true" />
                  </dt>
                  <dd>
                    <a className="hover:text-gray-900" href="mailto:hello@yuktamedia.com">
                      hello@yuktamedia.com
                    </a>
                  </dd>
                </div>
                <div className="flex gap-x-4">
                  <dt className="flex-none">
                    <span className="sr-only">Phone</span>
                    <PhoneIcon className="h-7 w-6 text-orange-600" aria-hidden="true" />
                  </dt>
                  <dd>
                    <a className="hover:text-gray-900" href="tel:+1 (555) 123-4567">
                      +1 (555) 123-4567
                    </a>
                  </dd>
                </div>
                <div className="flex gap-x-4">
                  <dt className="flex-none">
                    <span className="sr-only">Address</span>
                    <MapPinIcon className="h-7 w-6 text-orange-600" aria-hidden="true" />
                  </dt>
                  <dd>
                    123 Media Street, Suite 400
                    <br />
                    San Francisco, CA 94105
                  </dd>
                </div>
              </dl>
              {/* Optional map placeholder */}
              <div className="mt-8 h-48 w-full rounded-lg bg-gray-200 flex items-center justify-center text-gray-500">
                <span>Map placeholder</span>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <form className="rounded-2xl bg-gray-50 p-8 shadow-sm ring-1 ring-gray-200">
                <h3 className="text-xl font-semibold text-gray-900">Send us a message</h3>
                <div className="mt-6 grid grid-cols-1 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-gray-900">
                      Full name <span className="text-orange-600">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      id="name"
                      required
                      className="mt-2 block w-full rounded-md border-0 py-2 px-3 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-orange-600 sm:text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-gray-900">
                      Work email <span className="text-orange-600">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      id="email"
                      required
                      className="mt-2 block w-full rounded-md border-0 py-2 px-3 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-orange-600 sm:text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="company" className="block text-sm font-semibold text-gray-900">
                      Company name
                    </label>
                    <input
                      type="text"
                      name="company"
                      id="company"
                      className="mt-2 block w-full rounded-md border-0 py-2 px-3 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-orange-600 sm:text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-gray-900">
                      Message <span className="text-orange-600">*</span>
                    </label>
                    <textarea
                      name="message"
                      id="message"
                      rows={4}
                      required
                      className="mt-2 block w-full rounded-md border-0 py-2 px-3 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-orange-600 sm:text-sm"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full rounded-md bg-orange-600 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-orange-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 transition-colors"
                  >
                    Send message
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      <CTA />
    </>
  )
}