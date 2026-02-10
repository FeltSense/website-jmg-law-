import Image from 'next/image';

export default function Testimonials() {
  const testimonials = [
    {
      quote: "JMG Law Group provided exceptional representation during a difficult time. Their attention to detail and genuine care for my case made all the difference. I felt supported every step of the way.",
      author: "Sarah Mitchell",
      role: "Real Estate Client",
      image: "/images/testimonial-testimonials-0-1770732174406.jpg",
      rating: 5
    },
    {
      quote: "Professional, responsive, and results-driven. The team at JMG Law Group navigated complex legal challenges with expertise and clarity. I couldn't have asked for better representation.",
      author: "Michael Rodriguez",
      role: "Business Owner",
      image: "/images/testimonial-testimonials-0-1770732175012.jpg",
      rating: 5
    },
    {
      quote: "From our first consultation, I knew I was in capable hands. They explained everything in terms I could understand and fought tirelessly for the best outcome. Highly recommend their services.",
      author: "Emily Chen",
      role: "Personal Injury Client",
      image: "/images/testimonial-testimonials-0-1770732175524.jpg",
      rating: 5
    }
  ];

  return (
    <section id="testimonials" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-20">
          <h2 className="text-4xl lg:text-5xl font-semibold text-gray-900 mb-6">
            What Our Clients Say
          </h2>
          <p className="text-lg text-secondary-500">
            Real experiences from clients we've had the privilege to serve
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-2xl p-8 hover:shadow-md transition-shadow duration-300"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-5 h-5 text-primary-500"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              <blockquote className="text-gray-700 leading-relaxed mb-8">
                "{testimonial.quote}"
              </blockquote>

              <div className="flex items-center gap-4">
                <div className="relative w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.author}
                    fill
                    className="object-cover"
                    sizes="48px"
                  />
                </div>
                <div>
                  <div className="font-semibold text-gray-900">
                    {testimonial.author}
                  </div>
                  <div className="text-sm text-secondary-500">
                    {testimonial.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}