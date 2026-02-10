'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Phone, ArrowRight } from 'lucide-react'

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section id="hero" className="relative min-h-screen flex items-center">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-hero-1770732183413.png"
          alt="JMG Law Group - Professional Legal Services"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-slate-900/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-32 sm:py-40">
        <div className="max-w-4xl">
          {/* Animated Headline */}
          <h1
            className={`text-5xl sm:text-6xl lg:text-7xl font-light text-white leading-tight mb-8 transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            Experienced legal representation{' '}
            <span className="font-semibold text-primary-500">you can trust</span>
          </h1>

          {/* Subheadline */}
          <p
            className={`text-xl sm:text-2xl text-gray-200 font-light leading-relaxed mb-12 max-w-2xl transition-all duration-1000 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            Serving Miami Beach with personalized attention and proven results. We combine expert legal
            knowledge with a client-first approach.
          </p>

          {/* CTAs */}
          <div
            className={`flex flex-col sm:flex-row gap-4 transition-all duration-1000 delay-400 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            {/* Primary CTA */}
            <Link
              href="tel:+13054477272"
              className="inline-flex items-center justify-center gap-3 bg-primary-500 text-white px-8 py-4 rounded-lg font-medium text-lg hover:bg-primary-600 transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
            >
              <Phone className="w-5 h-5" />
              Call Now: +1 305-447-7272
            </Link>

            {/* Secondary CTA */}
            <Link
              href="#features"
              className="inline-flex items-center justify-center gap-3 bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-lg font-medium text-lg hover:bg-white/20 transition-all duration-300 border border-white/20 hover:border-white/40"
            >
              Learn More
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>

          {/* Trust Indicators */}
          <div
            className={`mt-16 pt-8 border-t border-white/20 transition-all duration-1000 delay-600 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <div className="flex flex-wrap items-center gap-8 text-white/80">
              <div className="flex flex-col">
                <span className="text-3xl font-semibold text-white">20+</span>
                <span className="text-sm font-light">Years Experience</span>
              </div>
              <div className="h-12 w-px bg-white/20" />
              <div className="flex flex-col">
                <span className="text-3xl font-semibold text-white">500+</span>
                <span className="text-sm font-light">Cases Won</span>
              </div>
              <div className="h-12 w-px bg-white/20" />
              <div className="flex flex-col">
                <span className="text-3xl font-semibold text-white">98%</span>
                <span className="text-sm font-light">Client Satisfaction</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/40 rounded-full p-1">
          <div className="w-1 h-3 bg-white/60 rounded-full mx-auto animate-pulse" />
        </div>
      </div>
    </section>
  )
}