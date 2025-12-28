'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Industries() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const industries = [
    {
      name: 'Enterprise',
      description: 'Comprehensive IT solutions for large-scale enterprises requiring robust infrastructure, security, and scalability.',
      services: ['Enterprise Infrastructure', 'Cloud Solutions', 'Security & Compliance', '24/7 Support'],
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop',
      icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4'
    },
    {
      name: 'Government',
      description: 'Secure, compliant IT infrastructure solutions designed for government agencies and public sector organizations.',
      services: ['Government Compliance', 'Secure Infrastructure', 'Data Protection', 'Disaster Recovery'],
      image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&h=600&fit=crop',
      icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z'
    },
    {
      name: 'Healthcare',
      description: 'HIPAA-compliant IT solutions for hospitals, clinics, and healthcare providers ensuring patient data security and system reliability.',
      services: ['HIPAA Compliance', 'Medical Records Systems', 'Telemedicine Infrastructure', 'Patient Data Security'],
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=800&h=600&fit=crop',
      icon: 'M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z'
    },
    {
      name: 'Education',
      description: 'Scalable IT infrastructure for schools, universities, and educational institutions supporting learning management and campus operations.',
      services: ['Learning Management Systems', 'Campus Networks', 'Student Information Systems', 'Remote Learning Solutions'],
      image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=600&fit=crop',
      icon: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253'
    },
    {
      name: 'Finance',
      description: 'Secure, high-performance IT infrastructure for banks, financial institutions, and fintech companies requiring strict security and compliance.',
      services: ['Financial Compliance', 'Secure Transactions', 'Risk Management Systems', 'Real-time Processing'],
      image: 'https://images.unsplash.com/photo-1556740758-90de374c12ad?w=800&h=600&fit=crop',
      icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z'
    },
    {
      name: 'Manufacturing',
      description: 'Industrial IT solutions for manufacturing companies supporting automation, IoT, and operational technology integration.',
      services: ['Industrial Automation', 'IoT Integration', 'Supply Chain Systems', 'Production Monitoring'],
      image: 'https://images.unsplash.com/photo-1565793298595-6a879b1d9497?w=800&h=600&fit=crop',
      icon: 'M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z'
    },
    {
      name: 'Retail',
      description: 'Point-of-sale and retail management IT solutions for stores, e-commerce platforms, and retail chains.',
      services: ['POS Systems', 'Inventory Management', 'E-commerce Platforms', 'Customer Analytics'],
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=600&fit=crop',
      icon: 'M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z'
    },
    {
      name: 'Smart Cities',
      description: 'Integrated IT infrastructure for smart city initiatives including IoT networks, public safety systems, and urban management platforms.',
      services: ['IoT Networks', 'Public Safety Systems', 'Traffic Management', 'Utility Monitoring'],
      image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&h=600&fit=crop',
      icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6'
    }
  ];

  return (
    <main className="min-h-screen bg-white text-black">
      {/* Top Contact Bar */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-10 text-sm">
            <div className="flex items-center gap-4 text-gray-600">
              <a href="mailto:info@connexedge.com" className="hover:text-black transition-colors flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span className="hidden sm:inline">info@connexedge.com</span>
              </a>
              <span className="hidden sm:inline text-gray-300">|</span>
              <a href="tel:+1234567890" className="hover:text-black transition-colors flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span className="hidden md:inline">+1 (234) 567-8900</span>
              </a>
            </div>
            <div className="text-gray-500 text-xs hidden lg:block">
              Enterprise IT Solutions Since 2009
            </div>
          </div>
        </div>
      </div>

      {/* Navbar */}
      <nav
        className={`fixed top-10 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-white/98 backdrop-blur-xl border-b border-gray-200 shadow-md'
            : 'bg-white'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-11 h-11 bg-black rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform duration-300 shadow-sm">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <span className="text-2xl font-bold text-black tracking-tight">ConnexEdge</span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              <Link href="/" className="px-4 py-2 text-gray-700 hover:text-black hover:bg-gray-50 rounded-lg transition-all duration-200 font-medium">
                Home
              </Link>
              <Link href="/services" className="px-4 py-2 text-gray-700 hover:text-black hover:bg-gray-50 rounded-lg transition-all duration-200 font-medium">
                Services
              </Link>
              <Link href="/about" className="px-4 py-2 text-gray-700 hover:text-black hover:bg-gray-50 rounded-lg transition-all duration-200 font-medium">
                About
              </Link>
              <Link href="/industries" className="px-4 py-2 text-black font-semibold rounded-lg transition-colors duration-200 relative">
                Industries
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-black"></span>
              </Link>
              <Link
                href="/#contact"
                className="ml-4 px-6 py-2.5 bg-black text-white hover:bg-gray-800 rounded-lg font-semibold transition-all duration-300 hover:shadow-lg hover:scale-105"
              >
                Get Started
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-gray-700 hover:text-black hover:bg-gray-100 rounded-lg transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="lg:hidden pb-4 border-t border-gray-200 mt-2 pt-4">
              <div className="flex flex-col gap-2">
                <Link 
                  href="/" 
                  className="px-4 py-3 text-gray-700 hover:text-black hover:bg-gray-50 rounded-lg transition-colors font-medium"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Home
                </Link>
                <Link 
                  href="/services" 
                  className="px-4 py-3 text-gray-700 hover:text-black hover:bg-gray-50 rounded-lg transition-colors font-medium"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Services
                </Link>
                <Link 
                  href="/about" 
                  className="px-4 py-3 text-gray-700 hover:text-black hover:bg-gray-50 rounded-lg transition-colors font-medium"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  About
                </Link>
                <Link 
                  href="/industries" 
                  className="px-4 py-3 text-black font-semibold bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Industries
                </Link>
                <Link
                  href="/#contact"
                  className="px-4 py-3 bg-black text-white hover:bg-gray-800 rounded-lg font-semibold text-center transition-colors mt-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Get Started
                </Link>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative px-4 sm:px-6 lg:px-8 pt-32 pb-20 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-block px-3 py-1 mb-6 bg-gray-100 border border-gray-200 rounded-full text-sm text-gray-700 font-medium">
              Industries
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 text-black">
              Industries We Serve
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Trusted by leading organizations across diverse sectors. We deliver tailored IT solutions for each industry's unique requirements.
            </p>
          </div>
        </div>
      </section>

      {/* Industries Grid */}
      <section className="px-4 sm:px-6 lg:px-8 py-20 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {industries.map((industry, index) => (
              <div key={index} className="group">
                <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300">
                  {/* Industry Image */}
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={industry.image}
                      alt={industry.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    <div className="absolute bottom-4 left-6">
                      <div className="w-14 h-14 bg-white text-black rounded-xl flex items-center justify-center mb-4">
                        <svg className="w-7 h-7 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={industry.icon} />
                        </svg>
                      </div>
                      <h3 className="text-3xl font-bold text-white">{industry.name}</h3>
                    </div>
                  </div>

                  {/* Industry Content */}
                  <div className="p-8">
                    <p className="text-gray-600 leading-relaxed mb-6">{industry.description}</p>

                    {/* Services List */}
                    <div className="mb-6">
                      <h4 className="text-sm font-semibold text-gray-900 mb-3 uppercase tracking-wide">Key Services</h4>
                      <div className="grid grid-cols-2 gap-2">
                        {industry.services.map((service, idx) => (
                          <div key={idx} className="flex items-center gap-2">
                            <div className="w-1.5 h-1.5 bg-black rounded-full"></div>
                            <span className="text-sm text-gray-700">{service}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <Link
                      href="/#contact"
                      className="inline-flex items-center text-black font-semibold hover:gap-3 transition-all duration-300"
                    >
                      Learn More
                      <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-black">
            Ready to Transform Your Industry?
          </h2>
          <p className="text-lg text-gray-600 mb-10 leading-relaxed">
            No matter your industry, we have the expertise and solutions to help your organization thrive in the digital age. Contact us to discuss your specific needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/#contact"
              className="px-8 py-4 bg-black text-white hover:bg-gray-800 rounded-lg font-semibold text-lg transition-all duration-300 hover:shadow-lg"
            >
              Get Started Today
            </Link>
            <Link
              href="/services"
              className="px-8 py-4 bg-white border-2 border-black hover:bg-gray-50 rounded-lg font-semibold text-lg transition-all duration-300"
            >
              View Our Services
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative px-4 sm:px-6 lg:px-8 py-16 border-t border-gray-200 bg-white">
        <div className="relative max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 lg:gap-12">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-black text-white rounded-xl flex items-center justify-center">
                  <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <span className="text-2xl font-bold text-black">ConnexEdge</span>
              </div>
              <p className="text-gray-600 leading-relaxed">
                Secure, scalable IT infrastructure, networking, and security solutions for enterprises, government, and smart cities.
              </p>
            </div>

            <div>
              <h4 className="text-lg font-semibold text-black mb-4">Quick Links</h4>
              <div className="space-y-3 text-gray-600">
                <Link href="/services" className="hover:text-black transition-colors block">Services</Link>
                <Link href="/about" className="hover:text-black transition-colors block">About</Link>
                <Link href="/industries" className="hover:text-black transition-colors block">Industries</Link>
                <Link href="/#contact" className="hover:text-black transition-colors block">Contact</Link>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-semibold text-black mb-4">Core Services</h4>
              <div className="space-y-3 text-gray-600">
                <span className="block">Infrastructure & Data Center</span>
                <span className="block">Networking (Wired & Wireless)</span>
                <span className="block">Security & Monitoring</span>
                <span className="block">Consulting & Advisory</span>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-black">Talk to an Expert</h4>
              <a href="mailto:info@connexedge.com" className="block text-gray-600 hover:text-black transition-colors">
                info@connexedge.com
              </a>
              <a href="tel:+1234567890" className="block text-gray-600 hover:text-black transition-colors">
                +1 (234) 567-8900
              </a>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-gray-200 text-center text-gray-500 text-sm">
            © {new Date().getFullYear()} ConnexEdge. All rights reserved.
          </div>
        </div>
      </footer>
    </main>
  );
}

