'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Navbar } from '@/components/Navbar';
import { BookCallModal } from '@/components/BookCallModal';
import { Button, Badge } from '@/components/ui';

export default function Home() {
  const [showBookCall, setShowBookCall] = useState(false);

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Stripe-style animated gradient background */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Base gradient - warm beige/brown tones */}
        <div className="absolute inset-0 bg-gradient-to-br from-ivory via-[#f5e6d3] to-copper/30" />
        {/* Animated wave blobs */}
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-[-30%] left-[-20%] w-[80%] h-[90%] bg-gradient-to-br from-copper/60 via-copper/40 to-transparent rounded-full blur-3xl animate-wave1" />
          <div className="absolute top-[0%] right-[-20%] w-[70%] h-[80%] bg-gradient-to-bl from-[#d4a574]/50 via-bistro-brown/20 to-transparent rounded-full blur-3xl animate-wave2" />
          <div className="absolute bottom-[-20%] left-[10%] w-[70%] h-[60%] bg-gradient-to-t from-bistro-brown/30 via-copper/20 to-transparent rounded-full blur-3xl animate-wave3" />
          <div className="absolute top-[20%] left-[40%] w-[50%] h-[50%] bg-gradient-to-r from-ivory/60 via-[#e8d5c4]/40 to-copper/30 rounded-full blur-3xl animate-wave2" />
        </div>
      </div>
      
      <Navbar />
      
      {/* Hero */}
      <section className="pt-32 pb-16 px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-british-green mb-6 leading-[1.1]">
            We partner with you<br />to systematize<br /><span className="text-copper">B2B revenue ops</span>
          </h1>
          <p className="text-lg text-bistro-brown/80 mb-8 max-w-2xl mx-auto">
            We become part of your team to build AI-powered lead workflows and drive thoughtful experimentation + execution.
          </p>
          <Button size="lg" onClick={() => setShowBookCall(true)}>
            Book a free discovery call
          </Button>
        </div>
        
        {/* Trust Badges */}
        <div className="max-w-4xl mx-auto mt-16">
          <p className="text-center text-sm text-bistro-brown/60 mb-6">Trusted by organizations that have been backed by:</p>
          <div className="flex flex-wrap items-center justify-center gap-8">
            <span className="text-bistro-brown/70 font-medium">On Deck</span>
            <span className="text-bistro-brown/70 font-medium">Techstars</span>
            <span className="text-bistro-brown/70 font-medium">Y Combinator</span>
            <span className="text-bistro-brown/70 font-medium">500 Startups</span>
          </div>
        </div>
      </section>

      {/* Who it's for - 3 columns */}
      <section className="py-20 px-4 bg-ivory relative z-10">
        <div className="max-w-5xl mx-auto">
          <p className="text-center text-bistro-brown/80 mb-4">
            We plug and play alongside you as your growth partners to
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-british-green text-center mb-12">
            systematically improve revenue, whether you&apos;re a:
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-copper/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-copper" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-british-green mb-2">SaaS/B2B Startup</h3>
              <p className="text-sm text-bistro-brown/70">Early-stage founders who found PMF and need to systematize GTM</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-mint/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-mint" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-british-green mb-2">Innovation Team</h3>
              <p className="text-sm text-bistro-brown/70">Leaders in larger orgs driving new initiatives</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-british-green/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-british-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-british-green mb-2">Product or Marketing Team</h3>
              <p className="text-sm text-bistro-brown/70">Teams needing AI-powered workflow automation</p>
            </div>
          </div>
        </div>
      </section>

      {/* Challenges Section */}
      <section className="py-20 px-4 bg-ivory relative z-10">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-british-green text-center mb-12">
            Have you ever experienced any of<br />these challenges?
          </h2>
          <div className="space-y-6">
            {[
              {
                challenge: 'Your outbound isn\'t resonating or unlocking value for users?',
                solution: 'Traction OS improves your targeting and positioning so you reach the right accounts with the right message.',
                color: 'copper'
              },
              {
                challenge: 'You\'re growing, but struggle to retain or monetize leads?',
                solution: 'Traction OS optimizes your funnel from lead generation to qualification, engagement, and conversion.',
                color: 'mint'
              },
              {
                challenge: 'How do you ensure go-to-market yields results?',
                solution: 'Traction OS aligns your messaging, campaigns, funnels and data foundations with product strategy to drive growth.',
                color: 'british-green'
              },
            ].map((item, i) => (
              <div key={i} className="flex flex-col md:flex-row gap-6 items-start bg-white rounded-2xl p-6 border border-gray-100">
                <div className={`flex-shrink-0 bg-${item.color}/10 rounded-xl p-4 text-${item.color}`}>
                  <p className="font-bold text-sm uppercase tracking-wide">{item.challenge}</p>
                </div>
                <div className="flex-1">
                  <p className="text-bistro-brown/80">{item.solution}</p>
                </div>
                <div className="flex-shrink-0 hidden md:block">
                  <div className={`w-12 h-12 bg-${item.color}/10 rounded-full flex items-center justify-center`}>
                    <svg className={`w-6 h-6 text-${item.color}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Button size="lg" onClick={() => setShowBookCall(true)}>
              Book a free discovery call
            </Button>
          </div>
        </div>
      </section>

      {/* Our Framework */}
      <section className="py-20 px-4 bg-white relative z-10">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-british-green mb-6">
                Our Growth Framework
              </h2>
              <p className="text-bistro-brown/80 mb-6">
                We take a scientific and systematic approach to optimize across the entire user journey, using best-in-class growth frameworks from companies like Reforge, a]6z, and more.
              </p>
            </div>
            <div className="space-y-8">
              {[
                { num: '1', title: 'DISCOVERY', desc: 'We define your ICP and ensure it\'s optimized for conversion.' },
                { num: '2', title: 'LEAD GENERATION', desc: 'We reduce friction so leads get to the "aha" moment of magic faster.' },
                { num: '3', title: 'ENGAGEMENT', desc: 'We help you find ways to boost frequency and depth of usage.' },
                { num: '4', title: 'CONVERSION', desc: 'We work with you to reduce churn and retain customers.' },
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-copper rounded-full flex items-center justify-center text-white font-bold">
                    {item.num}
                  </div>
                  <div>
                    <h4 className="font-bold text-british-green mb-1">{item.title}</h4>
                    <p className="text-sm text-bistro-brown/70">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 bg-ivory relative z-10">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-british-green text-center mb-12">
            Past results and testimonials
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                quote: 'Andrea is a rare mix of strategic depth and operational excellence. He helped us define our ICP and build a repeatable outbound process.',
                name: 'Seth Trudeau',
                role: 'VP Product, African Leadership Group'
              },
              {
                quote: 'David delivered outstanding results. He understands B2B and trade offs, executes fiercely, and treats it as a heartbeat.',
                name: 'Dylan Dyer',
                role: 'Founder and CEO, Victory Lap'
              },
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-2xl p-8 border border-gray-100">
                <p className="text-bistro-brown/80 mb-6 italic">&ldquo;{item.quote}&rdquo;</p>
                <div>
                  <p className="font-bold text-british-green">{item.name}</p>
                  <p className="text-sm text-bistro-brown/60">{item.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies / Logos */}
      <section className="py-20 px-4 bg-white relative z-10">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-xl md:text-2xl font-bold text-british-green text-center mb-12">
            Check out our case studies helping ambitious<br />organizations tackle some of the biggest challenges.
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {[
              'African Leadership Group',
              'StreetArt',
              'Room',
              'Victory Lap',
              '4.0 Schools',
              'Reforge',
            ].map((name, i) => (
              <div key={i} className="bg-ivory rounded-xl p-6 text-center border border-gray-100 hover:border-copper/30 transition-colors">
                <p className="font-bold text-british-green">{name}</p>
                <div className="flex gap-2 justify-center mt-3">
                  <Badge variant="default" className="text-xs">Case Study</Badge>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-gray-200 bg-british-green">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Image src="/LXD Logo Dark.png" alt="LXD" width={32} height={32} className="invert" />
            <span className="text-sm text-white/70">Learning By Design × Traction OS</span>
          </div>
          <div className="flex gap-6 text-sm text-white/60">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
          <p className="text-sm text-white/50">© 2024 All rights reserved</p>
        </div>
      </footer>

      <BookCallModal isOpen={showBookCall} onClose={() => setShowBookCall(false)} />
    </div>
  );
}
