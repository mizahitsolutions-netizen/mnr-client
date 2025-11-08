import React, { useState, useEffect } from 'react';
import { Star, Quote } from 'lucide-react';

export default function Testimonials() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "CEO, TechCorp Inc.",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80",
      text: "BuildPro transformed our office space beyond our expectations. Their attention to detail and commitment to deadlines was outstanding. The team was professional, responsive, and delivered exceptional quality.",
      rating: 5,
      project: "Corporate Office Renovation"
    },
    {
      name: "Michael Chen",
      role: "Property Developer",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
      text: "Working with BuildPro on our residential development was a game-changer. They managed every aspect flawlessly and the results speak for themselves. Highly recommend for any large-scale projects.",
      rating: 5,
      project: "Residential Complex"
    },
    {
      name: "Emily Rodriguez",
      role: "Restaurant Owner",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80",
      text: "From design to completion, BuildPro made our dream restaurant a reality. Their expertise in commercial spaces and ability to work within our budget was impressive. We couldn't be happier!",
      rating: 5,
      project: "Restaurant Build-Out"
    }
  ];

  // Auto-play carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [testimonials.length]);

  return (
    <section className="py-16 md:py-20 bg-gradient-to-br from-orange-600 to-orange-700 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">What Our Clients Say</h2>
          <p className="text-lg md:text-xl text-orange-100">Trusted by hundreds of satisfied clients</p>
        </div>
        
        <div className="relative max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-2xl p-6 sm:p-8 md:p-12 text-gray-900">
            <Quote className="w-12 h-12 md:w-16 md:h-16 text-orange-600 mb-4 md:mb-6" />
            
            <div className="flex mb-3 md:mb-4">
              {[...Array(testimonials[activeTestimonial].rating)].map((_, i) => (
                <Star key={i} className="w-4 h-4 md:w-5 md:h-5 fill-orange-600 text-orange-600" />
              ))}
            </div>
            
            <p className="text-base sm:text-lg md:text-2xl text-gray-700 mb-6 md:mb-8 leading-relaxed">
              "{testimonials[activeTestimonial].text}"
            </p>
            
            <div className="flex items-center gap-3 md:gap-4 mb-6 md:mb-8">
              <img
                src={testimonials[activeTestimonial].image}
                alt={testimonials[activeTestimonial].name}
                className="w-12 h-12 md:w-16 md:h-16 rounded-full object-cover flex-shrink-0"
              />
              <div>
                <div className="font-bold text-base md:text-lg">{testimonials[activeTestimonial].name}</div>
                <div className="text-sm md:text-base text-gray-600">{testimonials[activeTestimonial].role}</div>
                <div className="text-xs md:text-sm text-orange-600 font-semibold">
                  {testimonials[activeTestimonial].project}
                </div>
              </div>
            </div>
            
            <div className="flex justify-center gap-2">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveTestimonial(idx)}
                  className={`w-2 h-2 md:w-3 md:h-3 rounded-full transition-all ${
                    activeTestimonial === idx 
                      ? 'bg-orange-600 w-6 md:w-8' 
                      : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                  aria-label={`View testimonial ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}