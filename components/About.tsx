'use client'

import Image from 'next/image'
import { Scale, Users, Award, Clock } from 'lucide-react'

export default function About() {
  const stats = [
    { icon: Scale, value: '25+', label: 'Years Combined Experience' },
    { icon: Users, value: '1000+', label: 'Clients Represented' },
    { icon: Award, value: '98%', label: 'Success Rate' },
    { icon: Clock, value: '24/7', label: 'Client Support' },
  ]

  return (
    <section id="about" className="relative py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-4xl lg:text-5xl font-light text-gray-900 tracking-tight">
                Your Trusted Legal Partner in{' '}
                <span className="font-semibold text-primary-500">Miami Beach</span>
              </h2>
              <div className="w-16 h-1 bg-primary-500"></div>
            </div>

            <div className="space-y-6 text-lg text-secondary-500 leading-relaxed">
              <p>
                At JMG Law Group, we believe that exceptional legal representation shouldn't feel
                intimidating. For over two decades, we've been serving the Miami Beach community
                with a simple philosophy: combine deep legal expertise with genuine personal care.
              </p>
              <p>
                Our team brings together seasoned attorneys who understand that behind every case
                is a person with real concerns, real needs, and real hopes for the future. We take
                the time to listen, to understand your unique situation, and to craft legal
                strategies that protect your interests while keeping you informed every step of the
                way.
              </p>
              <p className="font-medium text-gray-900">
                Whether you're facing a complex legal challenge or need guidance on an important
                decision, we're here to provide the experienced representation you can trust and
                the personalized attention you deserve.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 pt-8">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="space-y-3 group"
                >
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary-50 text-primary-500 transition-colors group-hover:bg-primary-500 group-hover:text-white">
                    <stat.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-3xl font-semibold text-gray-900">{stat.value}</div>
                    <div className="text-sm text-secondary-500 leading-tight">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative lg:order-first">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="/images/about-background-1770732194918.png"
                alt="JMG Law Group team and office"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/20 to-transparent"></div>
            </div>
            <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-primary-500/5 rounded-full blur-3xl -z-10"></div>
            <div className="absolute -top-8 -left-8 w-64 h-64 bg-accent-500/5 rounded-full blur-3xl -z-10"></div>
          </div>
        </div>
      </div>
    </section>
  )
}