'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function About() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const values = [
    {
      title: 'Design-to-operations ownership across infrastructure, networking, and security',
      description: 'We take complete ownership from initial design through ongoing operations, ensuring seamless integration and optimal performance.'
    },
    {
      title: 'Tier-1 vendor partnerships ensuring best-in-class technology stacks',
      description: 'Strategic partnerships with leading technology vendors provide access to cutting-edge solutions and expertise.'
    },
    {
      title: 'Compliance-first mindset with continuous monitoring and governance',
      description: 'We prioritize security and compliance, implementing robust monitoring and governance frameworks.'
    },
    {
      title: 'Lifecycle services: consulting, deployment, optimization, and 24/7 support',
      description: 'Comprehensive services covering every stage of your IT infrastructure lifecycle.'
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
              <Link href="/about" className="px-4 py-2 text-black font-semibold rounded-lg transition-colors duration-200 relative">
                About
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-black"></span>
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
                  className="px-4 py-3 text-gray-700 hover:text-black hover:bg-gray-50 rounded-lg transition-colors font-medium"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Services
                </Link>
                <Link 
                  href="/about" 
                  className="px-4 py-3 text-black font-semibold bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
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
      <section className="relative px-4 sm:px-6 lg:px-8 pt-32 pb-20 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-block px-3 py-1 mb-6 bg-gray-100 border border-gray-200 rounded-full text-sm text-gray-700 font-medium">
              <span className="w-2 h-2 bg-green-500 rounded-full inline-block mr-2"></span>
              About Us
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 text-black">
              Trusted System Integrator for Critical IT
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              ConnexEdge architects secure, scalable IT environments that keep enterprises, government, and smart cities always-on and future-ready.
            </p>
          </div>
        </div>
      </section>

      {/* About Content Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-20 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop"
                alt="Our Team"
                className="w-full h-auto rounded-2xl shadow-lg"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-3xl sm:text-4xl font-bold text-black">Who We Are</h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                With over 15 years of experience, ConnexEdge has established itself as a leading provider of integrated IT infrastructure solutions. We specialize in designing, deploying, and managing secure, scalable IT ecosystems for enterprises, government agencies, and smart cities.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Our team of certified professionals brings deep technical expertise and a commitment to excellence, ensuring that every project delivers optimal performance, security, and reliability.
              </p>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
            {[
              { value: '500+', label: 'Enterprise Clients' },
              { value: '15+', label: 'Years Delivering Uptime' },
              { value: '1000+', label: 'Projects Deployed' },
              { value: '24/7', label: 'Managed Operations' }
            ].map((stat, index) => (
              <div
                key={index}
                className="p-8 bg-gray-50 border border-gray-200 rounded-2xl text-center hover:border-gray-300 hover:bg-gray-100 transition-all duration-300"
              >
                <div className="text-4xl sm:text-5xl font-bold text-black mb-2">
                  {stat.value}
                </div>
                <div className="text-base text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-black">
              What Sets Us Apart
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our core values and approach to IT infrastructure management
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-2xl p-8 hover:shadow-lg transition-all duration-300">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-black text-white rounded-lg flex items-center justify-center text-xl font-bold flex-shrink-0">
                    {index + 1}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-black mb-3">{value.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{value.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision & Mission Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-20 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-block px-3 py-1 mb-6 bg-gray-100 border border-gray-200 rounded-full text-sm text-gray-700 font-medium">
              Our Foundation
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-black">
              Vision & Mission
            </h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop"
                alt="Vision"
                className="w-full h-64 object-cover rounded-2xl mb-6"
              />
              <div className="bg-gray-50 border border-gray-200 rounded-2xl p-8">
                <div className="w-16 h-16 bg-black text-white rounded-xl mb-6 flex items-center justify-center">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </div>
                <h3 className="text-3xl sm:text-4xl font-bold mb-6 text-black">Our Vision</h3>
                <p className="text-lg sm:text-xl text-gray-600 leading-relaxed">
                  To be the leading provider of integrated IT infrastructure solutions, empowering organizations worldwide with cutting-edge technology that enables innovation, security, and sustainable growth.
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop"
                alt="Mission"
                className="w-full h-64 object-cover rounded-2xl mb-6"
              />
              <div className="bg-gray-50 border border-gray-200 rounded-2xl p-8">
                <div className="w-16 h-16 bg-black text-white rounded-xl mb-6 flex items-center justify-center">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-3xl sm:text-4xl font-bold mb-6 text-black">Our Mission</h3>
                <p className="text-lg sm:text-xl text-gray-600 leading-relaxed">
                  To deliver exceptional IT infrastructure, networking, and security solutions through deep technical expertise, strategic partnerships, and unwavering commitment to client success and operational excellence.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-black">
              Why Choose ConnexEdge
            </h2>
          </div>
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                'Proven expertise in enterprise-grade IT infrastructure and security solutions',
                'Comprehensive service portfolio from design to ongoing management',
                'Strategic partnerships with leading technology vendors',
                'Dedicated support ensuring optimal system performance and reliability',
                'Customized solutions tailored to specific business requirements',
                'Commitment to security, compliance, and industry best practices'
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 p-6 bg-white border border-gray-200 rounded-xl hover:border-gray-300 hover:shadow-md transition-all duration-300"
                >
                  <div className="shrink-0 w-8 h-8 mt-0.5 bg-black text-white rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-lg text-gray-700 group-hover:text-black transition-colors">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-20 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-black">
            Let's Build Something Great Together
          </h2>
          <p className="text-lg text-gray-600 mb-10 leading-relaxed">
            Ready to transform your IT infrastructure? Contact our team to discuss how we can help your organization achieve its technology goals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/#contact"
              className="px-8 py-4 bg-black text-white hover:bg-gray-800 rounded-lg font-semibold text-lg transition-all duration-300 hover:shadow-lg"
            >
              Get in Touch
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

