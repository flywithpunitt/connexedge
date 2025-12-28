'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Services() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const services = [
    {
      title: 'IT Infrastructure Solutions',
      description: 'End-to-end infrastructure design and implementation for modern enterprises. We provide comprehensive solutions from server deployment to cloud migration.',
      icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
      image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=600&fit=crop',
      features: ['Server Deployment', 'Cloud Migration', 'Virtualization', 'Storage Solutions']
    },
    {
      title: 'Networking (Wired & Wireless)',
      description: 'Robust network architectures ensuring seamless connectivity and performance. Enterprise-grade networking solutions for optimal performance.',
      icon: 'M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0',
      image: 'https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=800&h=600&fit=crop',
      features: ['Wired Networks', 'Wireless Solutions', 'Network Security', 'Performance Optimization']
    },
    {
      title: 'Server & Data Center Integration',
      description: 'Scalable server solutions and data center optimization for peak efficiency. Complete data center design and management services.',
      icon: 'M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01',
      image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=600&fit=crop',
      features: ['Data Center Design', 'Server Integration', 'Cooling Systems', 'Power Management']
    },
    {
      title: 'Network Monitoring & Management',
      description: 'Proactive monitoring and management ensuring optimal network health. 24/7 monitoring solutions for continuous uptime.',
      icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
      features: ['24/7 Monitoring', 'Performance Analytics', 'Alert Management', 'Reporting']
    },
    {
      title: 'Video Surveillance & VMS',
      description: 'Advanced surveillance systems and video management solutions for security. Complete CCTV and access control integration.',
      icon: 'M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z',
      image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&h=600&fit=crop',
      features: ['CCTV Installation', 'VMS Integration', 'Access Control', 'Remote Monitoring']
    },
    {
      title: 'IT Consulting & Advisory',
      description: 'Strategic IT guidance to align technology with business objectives. Expert consulting services for digital transformation.',
      icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4',
      image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop',
      features: ['Strategic Planning', 'Technology Assessment', 'Digital Transformation', 'Best Practices']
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
              <Link href="/services" className="px-4 py-2 text-black font-semibold rounded-lg transition-colors duration-200 relative">
                Services
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-black"></span>
              </Link>
              <Link href="/about" className="px-4 py-2 text-gray-700 hover:text-black hover:bg-gray-50 rounded-lg transition-all duration-200 font-medium">
                About
              </Link>
              <Link href="/industries" className="px-4 py-2 text-gray-700 hover:text-black hover:bg-gray-50 rounded-lg transition-all duration-200 font-medium">
                Industries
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
                  className="px-4 py-3 text-black font-semibold bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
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
                  className="px-4 py-3 text-gray-700 hover:text-black hover:bg-gray-50 rounded-lg transition-colors font-medium"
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
      <section className="relative px-4 sm:px-6 lg:px-8 pt-32 pb-16 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-block px-3 py-1 mb-6 bg-gray-100 border border-gray-200 rounded-full text-sm text-gray-700 font-medium">
              Our Services
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 text-black">
              Comprehensive IT Solutions
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We deliver end-to-end IT infrastructure, networking, and security solutions tailored to your business needs.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="px-4 sm:px-6 lg:px-8 py-20 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
            {services.map((service, index) => (
              <div key={index} className="group">
                <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300">
                  {/* Service Image */}
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                    <div className="absolute bottom-4 left-6">
                      <div className="w-14 h-14 bg-white text-black rounded-xl flex items-center justify-center mb-4">
                        <svg className="w-7 h-7 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={service.icon} />
                        </svg>
                      </div>
                    </div>
                  </div>

                  {/* Service Content */}
                  <div className="p-8">
                    <h3 className="text-2xl font-bold text-black mb-4">{service.title}</h3>
                    <p className="text-gray-600 leading-relaxed mb-6">{service.description}</p>

                    {/* Features List */}
                    <div className="grid grid-cols-2 gap-3 mb-6">
                      {service.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-black rounded-full"></div>
                          <span className="text-sm text-gray-700">{feature}</span>
                        </div>
                      ))}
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
            Ready to Transform Your IT Infrastructure?
          </h2>
          <p className="text-lg text-gray-600 mb-10 leading-relaxed">
            Contact our experts today to discuss your specific needs and discover how we can help elevate your technology infrastructure.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/#contact"
              className="px-8 py-4 bg-black text-white hover:bg-gray-800 rounded-lg font-semibold text-lg transition-all duration-300 hover:shadow-lg"
            >
              Get a Free Consultation
            </Link>
            <Link
              href="/"
              className="px-8 py-4 bg-white border-2 border-black hover:bg-gray-50 rounded-lg font-semibold text-lg transition-all duration-300"
            >
              Back to Home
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

