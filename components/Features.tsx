'use client'

import { Star, MapPin, Users, Scale, Heart, Award } from 'lucide-react'
import Image from 'next/image'

export default function Features() {
  const features = [
    {
      icon: Star,
      title: '5.0-Star Rated Service',
      description: 'Proven client satisfaction with consistently excellent results and testimonials that speak to our commitment to excellence.',
      stat: '5.0',
      statLabel: 'Client Rating'
    },
    {
      icon: MapPin,
      title: 'Miami Beach Location',
      description: 'Conveniently located in the heart of Miami Beach, making it easy for you to access expert legal counsel when you need it most.',
      stat: 'Central',
      statLabel: 'Miami Beach'
    },
    {
      icon: Users,
      title: 'Personalized Attention',
      description: 'Every client receives dedicated, responsive communication and individualized legal strategies tailored to their unique situation.',
      stat: '1-on-1',
      statLabel: 'Direct Access'
    },
    {
      icon: Scale,
      title: 'Comprehensive Expertise',
      description: 'Full-spectrum legal services across multiple practice areas, ensuring you have the right expertise for any legal challenge.',
      stat: 'Multi',
      statLabel: 'Practice Areas'
    },
    {
      icon: Heart,
      title: 'Community Commitment',
      description: 'Deep roots in the Miami Beach community with local knowledge that makes a real difference in achieving favorable outcomes.',
      stat: 'Local',
      statLabel: 'Expert Knowledge'
    },
    {
      icon: Award,
      title: 'Proven Results',
      description: 'Track record of successful case outcomes and satisfied clients who trust us with their most important legal matters.',
      stat: 'Trusted',
      statLabel: 'Since Day One'
    }
  ]

  return (
    <section id="features" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-20">
          <h2 className="text-5xl font-light text-gray-900 mb-6">
            Why Choose <span className="font-semibold">JMG Law Group</span>
          </h2>
          <p className="text-xl text-gray-600 font-light leading-relaxed">
            Experience the difference of working with a legal team that combines proven expertise with genuine care for your success.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className="group relative bg-white border border-gray-200 rounded-lg p-8 hover:border-primary-500 hover:shadow-md transition-all duration-300"
              >
                {/* Icon */}
                <div className="w-12 h-12 bg-primary-50 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary-500 transition-colors duration-300">
                  <Icon className="w-6 h-6 text-primary-500 group-hover:text-white transition-colors duration-300" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  {feature.description}
                </p>

                {/* Stat */}
                <div className="pt-4 border-t border-gray-100">
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-semibold text-primary-500">
                      {feature.stat}
                    </span>
                    <span className="text-sm text-gray-500 font-medium">
                      {feature.statLabel}
                    </span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Supporting Images - Contextual Placement */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 pt-12 border-t border-gray-200">
          <div className="relative">
            <div className="relative aspect-[4/3] rounded-lg overflow-hidden shadow-sm">
              <Image
                src="/images/services-feature-1770732181974.png"
                alt="JMG Law Group professional legal services"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="mt-6">
              <h3 className="text-2xl font-semibold text-gray-900 mb-3">
                Professional Excellence
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Our commitment to professional excellence ensures every client receives top-tier legal representation backed by years of experience and dedication.
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="relative aspect-[4/3] rounded-lg overflow-hidden shadow-sm">
              <Image
                src="/images/services-feature-1770732186917.png"
                alt="Personalized legal attention at JMG Law Group"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="mt-6">
              <h3 className="text-2xl font-semibold text-gray-900 mb-3">
                Client-Centered Approach
              </h3>
              <p className="text-gray-600 leading-relaxed">
                We prioritize understanding your unique needs and goals, providing personalized legal strategies that deliver results while keeping you informed every step of the way.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}