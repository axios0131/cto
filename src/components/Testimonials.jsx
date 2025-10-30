const Testimonials = () => {
  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'CEO',
      company: 'TechStart Inc',
      avatar: 'https://ui-avatars.com/api/?name=Sarah+Johnson&background=3b82f6&color=fff&size=128',
      content: 'This platform has completely transformed how our team works. We\'ve seen a 40% increase in productivity since making the switch. The intuitive interface and powerful features are exactly what we needed.',
      rating: 5,
    },
    {
      name: 'Michael Chen',
      role: 'Product Manager',
      company: 'InnovateCo',
      avatar: 'https://ui-avatars.com/api/?name=Michael+Chen&background=8b5cf6&color=fff&size=128',
      content: 'The automation features alone have saved us countless hours every week. Customer support is outstanding, and the integration with our existing tools was seamless. Highly recommend!',
      rating: 5,
    },
    {
      name: 'Emily Rodriguez',
      role: 'Head of Operations',
      company: 'ScaleUp Solutions',
      avatar: 'https://ui-avatars.com/api/?name=Emily+Rodriguez&background=ec4899&color=fff&size=128',
      content: 'We tried several solutions before finding this one. The difference is night and day. Our team collaboration has improved dramatically, and the analytics help us make better decisions.',
      rating: 5,
    },
    {
      name: 'David Kim',
      role: 'Founder',
      company: 'StartupHub',
      avatar: 'https://ui-avatars.com/api/?name=David+Kim&background=10b981&color=fff&size=128',
      content: 'As a startup, we needed something powerful yet affordable. This platform delivers on both fronts. The scalability means it will grow with us as our team expands.',
      rating: 5,
    },
  ];

  const companies = [
    { name: 'Company 1', logo: 'https://via.placeholder.com/150x50/3b82f6/ffffff?text=Company+1' },
    { name: 'Company 2', logo: 'https://via.placeholder.com/150x50/8b5cf6/ffffff?text=Company+2' },
    { name: 'Company 3', logo: 'https://via.placeholder.com/150x50/ec4899/ffffff?text=Company+3' },
    { name: 'Company 4', logo: 'https://via.placeholder.com/150x50/10b981/ffffff?text=Company+4' },
    { name: 'Company 5', logo: 'https://via.placeholder.com/150x50/f59e0b/ffffff?text=Company+5' },
    { name: 'Company 6', logo: 'https://via.placeholder.com/150x50/ef4444/ffffff?text=Company+6' },
  ];

  return (
    <section id="testimonials" className="py-20 bg-gradient-to-br from-primary-50 to-purple-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Trusted by Industry Leaders
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
              Join thousands of companies that have transformed their workflow with our platform.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <svg
                      key={i}
                      className="w-5 h-5 text-yellow-400"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                
                <p className="text-gray-700 mb-6 text-lg leading-relaxed">
                  "{testimonial.content}"
                </p>
                
                <div className="flex items-center gap-4">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-14 h-14 rounded-full"
                  />
                  <div>
                    <div className="font-semibold text-gray-900">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-gray-600">
                      {testimonial.role} at {testimonial.company}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="border-t-2 border-gray-200 pt-12">
            <p className="text-center text-gray-600 mb-8 font-semibold">
              TRUSTED BY LEADING COMPANIES WORLDWIDE
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center justify-items-center opacity-60 hover:opacity-100 transition-opacity">
              {companies.map((company, index) => (
                <div key={index} className="grayscale hover:grayscale-0 transition-all">
                  <img
                    src={company.logo}
                    alt={company.name}
                    className="h-8 object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
