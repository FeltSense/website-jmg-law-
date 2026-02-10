'use client'

import Image from 'next/image'
import { Scale, Users, FileText, Home, Briefcase, Heart } from 'lucide-react'

const services = [
  {
    icon: Scale,
    title: 'Personal Injury',
    description: 'Comprehensive representation for accident victims, ensuring you receive fair compensation for medical expenses, lost wages, and pain and suffering.',
  },
  {
    icon: Briefcase,
    title: 'Business Law',
    description: 'Strategic legal counsel for businesses of all sizes, from formation and contracts to disputes and transactions.',
  },
  {
    icon: Home,
    title: 'Real Estate',
    description: 'Expert guidance through property transactions, closings, title issues, and landlord-tenant matters in Miami Beach.',
  },
  {
    icon: Users,
    title: 'Family Law',
    description: 'Compassionate support for divorce, custody, child support, and other sensitive family legal matters.',
  },
  {
    icon: FileText,
    title: 'Estate Planning',
    description: 'Thoughtful planning to protect your assets and loved ones through wills, trusts, and comprehensive estate strategies.',
  },
  {
    icon: Heart,
    title: 'Immigration',
    description: 'Dedicated assistance with visas, green cards, citizenship applications, and complex immigration challenges.',
  },
]

export default function Services() {
  return (
    <section id="services" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl">
          <h2 className="text-4xl font-light text-gray-900 mb-4">
            Practice Areas
          </h2>
          <p className="text-lg text-gray-600 font-light">
            Comprehensive legal services tailored to your unique needs. We bring decades of combined experience across multiple practice areas, ensuring you receive expert representation every step of the way.
          </p>
        </div>

        {/* Featured Services with Images */}
        <div className="mt-20 grid lg:grid-cols-2 gap-8 mb-20">
          <div className="relative group overflow-hidden rounded-sm">
            <div className="relative h-96">
              <Image
                src="/images/services-feature-1770732194633.png"
                alt="Legal consultation"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-gray-900/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-10">
                <h3 className="text-2xl font-light text-white mb-3">
                  Client-Centered Approach
                </h3>
                <p className="text-gray-200 font-light leading-relaxed">
                  Every case receives personalized attention. We take time to understand your situation, explain your options clearly, and develop strategies aligned with your goals.
                </p>
              </div>
            </div>
          </div>

          <div className="relative group overflow-hidden rounded-sm">
            <div className="relative h-96">
              <Image
                src="/images/services-feature-1770732195918.png"
                alt="Legal expertise"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-gray-900/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-10">
                <h3 className="text-2xl font-light text-white mb-3">
                  Proven Track Record
                </h3>
                <p className="text-gray-200 font-light leading-relaxed">
                  Decades of successful outcomes across diverse legal matters. Our experience translates to effective representation and favorable results for our clients.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative p-10 bg-gray-50 hover:bg-white transition-all duration-300 hover:shadow-md rounded-sm"
            >
              <div className="flex items-start gap-4 mb-6">
                <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-sm bg-primary-500/10 text-primary-500 group-hover:bg-primary-500 group-hover:text-white transition-colors duration-300">
                  <service.icon className="w-6 h-6" strokeWidth={1.5} />
                </div>
                <h3 className="text-xl font-light text-gray-900 pt-2">
                  {service.title}
                </h3>
              </div>
              <p className="text-gray-600 font-light leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-20 text-center">
          <p className="text-gray-600 font-light mb-8 text-lg">
            Don't see your specific need? We handle a wide range of legal matters.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center justify-center px-8 py-4 text-base font-normal text-white bg-primary-500 hover:bg-primary-600 transition-colors duration-200 rounded-sm"
          >
            Schedule a Consultation
          </a>
        </div>
      </div>
    </section>
  )
}