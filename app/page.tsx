'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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

      {/* Premium Navbar */}
      <nav
        className={`fixed top-10 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-white/98 backdrop-blur-xl border-b border-gray-200 shadow-md'
            : 'bg-transparent'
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
              <span className="text-2xl font-bold text-black tracking-tight">
                ConnexEdge
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              <Link href="/" className="px-4 py-2 text-black font-semibold rounded-lg transition-colors duration-200 relative">
                Home
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-black"></span>
              </Link>
              <Link href="/services" className="px-4 py-2 text-gray-700 hover:text-black hover:bg-gray-50 rounded-lg transition-all duration-200 font-medium">
                Services
              </Link>
              <Link href="/about" className="px-4 py-2 text-gray-700 hover:text-black hover:bg-gray-50 rounded-lg transition-all duration-200 font-medium">
                About
              </Link>
              <Link href="/industries" className="px-4 py-2 text-gray-700 hover:text-black hover:bg-gray-50 rounded-lg transition-all duration-200 font-medium">
                Industries
              </Link>
              <a
                href="#contact"
                className="ml-4 px-6 py-2.5 bg-black text-white hover:bg-gray-800 rounded-lg font-semibold transition-all duration-300 hover:shadow-lg hover:scale-105"
              >
                Get Started
              </a>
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
                  className="px-4 py-3 text-black font-semibold bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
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
                  className="px-4 py-3 text-gray-700 hover:text-black hover:bg-gray-50 rounded-lg transition-colors font-medium"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Industries
                </Link>
                <a
                  href="#contact"
                  className="px-4 py-3 bg-black text-white hover:bg-gray-800 rounded-lg font-semibold text-center transition-colors mt-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Get Started
                </a>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative px-4 sm:px-6 lg:px-8 pt-32 pb-20 sm:pb-28 lg:pb-36 overflow-hidden bg-gradient-to-br from-white via-gray-50 to-white">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}></div>
        </div>

        <div className="relative max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 bg-black text-white rounded-full shadow-lg animate-fade-in">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium">Trusted by 500+ Enterprises</span>
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight mb-6 text-black">
                Complete IT Infrastructure,<br />
                <span className="text-gray-700">
                  Networking & Security Solutions
                </span>
              </h1>
              <p className="text-base sm:text-lg lg:text-xl text-gray-600 mb-10 leading-relaxed">
                We design, deploy, and manage secure, scalable IT ecosystems for enterprises, government, and smart cities.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <a
                  href="#contact"
                  className="px-8 py-4 bg-black text-white hover:bg-gray-800 rounded-lg font-semibold text-lg text-center transition-all duration-300 hover:shadow-xl hover:scale-105"
                >
                  Get a Free Consultation
                </a>
                <Link
                  href="/services"
                  className="px-8 py-4 bg-white border-2 border-black hover:bg-gray-50 rounded-lg font-semibold text-lg text-center transition-all duration-300 hover:scale-105"
                >
                  Our Services
                </Link>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
                {[
                  { value: '500+', label: 'Clients', icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z' },
                  { value: '15+', label: 'Years', icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z' },
                  { value: '1000+', label: 'Projects', icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' },
                  { value: '24/7', label: 'Support', icon: 'M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z' }
                ].map((stat, index) => (
                  <div key={index} className="text-center p-4 bg-white rounded-xl border border-gray-200 hover:border-black hover:shadow-lg transition-all duration-300">
                    <div className="w-10 h-10 bg-black rounded-lg flex items-center justify-center mx-auto mb-2">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={stat.icon} />
                      </svg>
                    </div>
                    <div className="text-2xl sm:text-3xl font-bold text-black mb-1">
                      {stat.value}
                    </div>
                    <div className="text-xs sm:text-sm text-gray-600">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Hero Visual - Tech Dashboard */}
            <div className="relative hidden lg:block">
              <div className="relative">
                {/* Glow effect behind */}
                <div className="absolute -inset-4 bg-gradient-to-r from-black/20 via-black/10 to-transparent rounded-3xl blur-2xl"></div>
                
                {/* Main dashboard container */}
                <div className="relative bg-gradient-to-br from-gray-900 to-black rounded-3xl p-8 border-2 border-gray-800 shadow-2xl">
                  {/* Dashboard header */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                      <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    </div>
                    <div className="text-white text-sm font-medium">ConnexEdge Dashboard</div>
                  </div>

                  {/* Network visualization */}
                  <div className="space-y-6">
                    {/* Network nodes */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-white/10 rounded-xl border border-white/20 flex items-center justify-center">
                          <svg className="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2" />
                          </svg>
                        </div>
                        <div>
                          <div className="text-white text-sm font-semibold">Data Center 01</div>
                          <div className="text-gray-400 text-xs">99.9% Uptime</div>
                        </div>
                      </div>
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    </div>

                    {/* Connection lines */}
                    <div className="flex items-center justify-center gap-2">
                      <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gray-600 to-transparent"></div>
                      <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                      <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gray-600 to-transparent"></div>
                    </div>

                    {/* Cloud services */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                        <div className="flex items-center gap-2 mb-2">
                          <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                          <span className="text-white text-xs font-medium">Cloud</span>
                        </div>
                        <div className="text-green-400 text-lg font-bold">Active</div>
                      </div>
                      <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                        <div className="flex items-center gap-2 mb-2">
                          <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
                          <span className="text-white text-xs font-medium">Network</span>
                        </div>
                        <div className="text-green-400 text-lg font-bold">Active</div>
                      </div>
                    </div>

                    {/* Stats bar */}
                    <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-gray-400 text-xs">System Performance</span>
                        <span className="text-white text-xs font-bold">98%</span>
                      </div>
                      <div className="w-full bg-gray-800 rounded-full h-2">
                        <div className="bg-gradient-to-r from-green-400 to-blue-500 h-2 rounded-full" style={{ width: '98%' }}></div>
                      </div>
                    </div>
                  </div>

                  {/* Footer status */}
                  <div className="mt-6 flex items-center justify-between pt-4 border-t border-white/10">
                    <div className="flex items-center gap-2 text-xs text-gray-400">
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                      <span>All Systems Operational</span>
                    </div>
                    <div className="text-xs text-gray-500">24/7 Monitoring</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About ConnexEdge */}
      <section id="about" className="relative px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-32 bg-white">
        <div className="relative max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-gray-100 border border-gray-200 rounded-full text-sm text-gray-700 font-medium">
                <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                About Us
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-black">
                Trusted System Integrator for Critical IT
              </h2>
              <p className="text-lg sm:text-xl text-gray-600 leading-relaxed">
                ConnexEdge architects secure, scalable IT environments that keep enterprises, government, and smart cities always-on and future-ready.
              </p>
              <div className="space-y-4">
                {[
                  'Design-to-operations ownership across infrastructure, networking, and security',
                  'Tier-1 vendor partnerships ensuring best-in-class technology stacks',
                  'Compliance-first mindset with continuous monitoring and governance',
                  'Lifecycle services: consulting, deployment, optimization, and 24/7 support'
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-3 group">
                    <div className="mt-1 w-8 h-8 rounded-lg bg-black text-white flex items-center justify-center text-xs font-semibold group-hover:scale-110 transition-transform">
                      {index + 1}
                    </div>
                    <p className="text-gray-700 group-hover:text-black transition-colors">{item}</p>
                  </div>
                ))}
              </div>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-black font-semibold hover:gap-3 transition-all duration-300 mt-6"
              >
                Learn More About Us
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>

            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=600&fit=crop"
                alt="IT Infrastructure"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -right-6 bg-black text-white p-6 rounded-2xl shadow-xl hidden lg:block">
                <div className="text-4xl font-bold mb-1">15+</div>
                <div className="text-sm text-gray-300">Years of Excellence</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Client Logos Section */}
      <section className="relative px-4 sm:px-6 lg:px-8 py-12 bg-gray-50 border-y border-gray-200">
        <div className="relative max-w-7xl mx-auto">
          <p className="text-center text-sm text-gray-500 mb-6 font-medium">Trusted by Industry Leaders</p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12 opacity-60">
            {['Enterprise', 'Government', 'Healthcare', 'Finance', 'Education', 'Manufacturing'].map((name, i) => (
              <div key={i} className="text-xl font-bold text-gray-400 hover:text-black transition-colors">
                {name}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Services */}
      <section id="services" className="relative px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-32 bg-white">
        <div className="relative max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-block px-3 py-1 mb-6 bg-gray-100 border border-gray-200 rounded-full text-sm text-gray-700 font-medium">
              Our Services
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-black">
              Core Services
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">Comprehensive IT solutions tailored to your business needs</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'IT Infrastructure Solutions',
                description: 'End-to-end infrastructure design and implementation for modern enterprises.',
                icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z'
              },
              {
                title: 'Networking (Wired & Wireless)',
                description: 'Robust network architectures ensuring seamless connectivity and performance.',
                icon: 'M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0'
              },
              {
                title: 'Server & Data Center Integration',
                description: 'Scalable server solutions and data center optimization for peak efficiency.',
                icon: 'M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01'
              },
              {
                title: 'Network Monitoring & Management',
                description: 'Proactive monitoring and management ensuring optimal network health.',
                icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z'
              },
              {
                title: 'Video Surveillance & VMS',
                description: 'Advanced surveillance systems and video management solutions for security.',
                icon: 'M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z'
              },
              {
                title: 'IT Consulting & Advisory',
                description: 'Strategic IT guidance to align technology with business objectives.',
                icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4'
              }
            ].map((service, index) => (
              <div
                key={index}
                className="group relative p-8 bg-white border-2 border-gray-200 rounded-2xl hover:border-black hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="relative">
                  <div className="w-16 h-16 bg-black text-white rounded-xl mb-6 flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={service.icon} />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-black group-hover:text-gray-800 transition-colors">{service.title}</h3>
                  <p className="text-gray-600 leading-relaxed mb-4">{service.description}</p>
                  <Link
                    href="/services"
                    className="inline-flex items-center text-black font-semibold text-sm hover:gap-2 transition-all duration-300"
                  >
                    Learn More
                    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-8 py-4 bg-black text-white hover:bg-gray-800 rounded-lg font-semibold text-lg transition-all duration-300 hover:shadow-lg"
            >
              View All Services
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="relative px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-32 bg-white">
        <div className="relative max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-block px-3 py-1 mb-6 bg-gray-100 border border-gray-200 rounded-full text-sm text-gray-700 font-medium">
              Our Foundation
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-black">
              Vision & Mission
            </h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            <div className="group relative p-10 bg-gray-50 border border-gray-200 rounded-2xl hover:border-gray-300 hover:shadow-lg transition-all duration-300">
              <div className="relative">
                <div className="w-16 h-16 bg-black text-white rounded-xl mb-6 flex items-center justify-center">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </div>
                <h3 className="text-3xl sm:text-4xl font-bold mb-6 text-black">Our Vision</h3>
                <p className="text-lg sm:text-xl text-gray-600 leading-relaxed">
                  To be the leading provider of integrated IT infrastructure solutions, empowering organizations
                  worldwide with cutting-edge technology that enables innovation, security, and sustainable growth.
                </p>
              </div>
            </div>
            <div className="group relative p-10 bg-gray-50 border border-gray-200 rounded-2xl hover:border-gray-300 hover:shadow-lg transition-all duration-300">
              <div className="relative">
                <div className="w-16 h-16 bg-black text-white rounded-xl mb-6 flex items-center justify-center">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-3xl sm:text-4xl font-bold mb-6 text-black">Our Mission</h3>
                <p className="text-lg sm:text-xl text-gray-600 leading-relaxed">
                  To deliver exceptional IT infrastructure, networking, and security solutions through deep technical
                  expertise, strategic partnerships, and unwavering commitment to client success and operational excellence.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose ConnexEdge */}
      <section className="relative px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-32 bg-gray-50">
        <div className="relative max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-block px-3 py-1 mb-6 bg-gray-100 border border-gray-200 rounded-full text-sm text-gray-700 font-medium">
              Why Us
            </div>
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
                  className="group flex items-start gap-4 p-6 bg-white border border-gray-200 rounded-xl hover:border-gray-300 hover:shadow-md transition-all duration-300"
                >
                  <div className="shrink-0 w-8 h-8 mt-0.5 bg-black text-white rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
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

      {/* Industries We Serve */}
      <section id="industries" className="relative px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-32 bg-gray-50">
        <div className="relative max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-block px-3 py-1 mb-6 bg-gray-100 border border-gray-200 rounded-full text-sm text-gray-700 font-medium">
              Industries
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-black">
              Industries We Serve
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">Trusted by leading organizations across diverse sectors</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {[
              { name: 'Enterprise', icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4' },
              { name: 'Government', icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z' },
              { name: 'Healthcare', icon: 'M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z' },
              { name: 'Education', icon: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253' },
              { name: 'Finance', icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z' },
              { name: 'Manufacturing', icon: 'M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z' },
              { name: 'Retail', icon: 'M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z' },
              { name: 'Smart Cities', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' }
            ].map((industry, index) => (
              <div
                key={index}
                className="group relative p-6 bg-white border-2 border-gray-200 rounded-xl text-center hover:border-black hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="w-12 h-12 bg-black rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={industry.icon} />
                  </svg>
                </div>
                <p className="text-lg font-semibold text-black group-hover:text-gray-800 transition-colors">{industry.name}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              href="/industries"
              className="inline-flex items-center gap-2 px-8 py-4 bg-black text-white hover:bg-gray-800 rounded-lg font-semibold text-lg transition-all duration-300 hover:shadow-lg"
            >
              Explore All Industries
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Strong CTA Section */}
      <section id="contact" className="relative px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-32 overflow-hidden bg-black text-white">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}></div>
        </div>
        <div className="relative max-w-5xl mx-auto text-center">
          <div className="inline-block px-4 py-2 mb-6 bg-white/10 border border-white/20 rounded-full text-sm text-white font-medium backdrop-blur-sm">
            Get Started Today
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-white">
            Ready to Build a Secure IT Future?
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 mb-10 leading-relaxed max-w-3xl mx-auto">
            Connect with our experts to discuss your IT infrastructure needs and discover how we can help transform your technology landscape.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#contact"
              className="px-12 py-6 bg-white text-black hover:bg-gray-100 rounded-lg font-semibold text-lg transition-all duration-300 hover:shadow-xl hover:scale-105"
            >
              Talk to an Expert
            </a>
            <a
              href="tel:+1234567890"
              className="px-12 py-6 bg-transparent border-2 border-white text-white hover:bg-white/10 rounded-lg font-semibold text-lg transition-all duration-300"
            >
              Call Us Now
            </a>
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
                <span className="text-2xl font-bold text-black">
                  ConnexEdge
                </span>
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
                <a href="#contact" className="hover:text-black transition-colors block">Contact</a>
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
              <div className="flex items-center gap-3">
                {['/globe.svg', '/window.svg', '/file.svg'].map((icon, index) => (
                  <a
                    key={index}
                    href="#"
                    className="w-10 h-10 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center hover:border-gray-300 hover:bg-gray-200 transition-all"
                  >
                    <img src={icon} alt="" className="w-5 h-5 opacity-80" />
                  </a>
                ))}
              </div>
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