'use client';

import React, { useState } from 'react';
import { Calendar, Users, Target, CheckCircle2, ArrowRight, Zap, AlertCircle, TrendingDown } from 'lucide-react';
import Navigation from '../components/Navigation';

export default function Workshop3Page() {
  const [hoveredTestimonial, setHoveredTestimonial] = useState<number | null>(null);

  const testimonials = [
    {
      quote: "Arthur helped our leaders speak with clarity and purpose.",
      initials: "AD",
      color: "bg-amber-500"
    },
    {
      quote: "This changed how our teams pitch opportunities and communicate decisions.",
      initials: "JS",
      color: "bg-orange-500"
    },
    {
      quote: "The Swarm Effect gave us a shared language for influence and alignment.",
      initials: "MC",
      color: "bg-yellow-500"
    }
  ];

  const benefits = [
    "Communicate change with confidence",
    "Turn complex updates into clear, memorable messages",
    "Move audiences from data to decision",
    "Strengthen cross-functional communication",
    "Pitch opportunities with persuasive structure",
    "Work from a shared narrative toolkit that reduces friction"
  ];

  const afterWorkshop = [
    "Your teams align faster",
    "Your leaders sound clear and confident",
    "Your messages land the first time",
    "Your opportunities get traction",
    "Your strategy becomes believable",
    "Your cross-functional groups move with less friction"
  ];

  const doNothingCosts = [
    "Good strategies stall",
    "AI and transformation work lose momentum",
    "Teams remain neutral and disconnected",
    "Decisions slow down",
    "Opportunities slip away"
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-amber-500/30">
      <Navigation />

      {/* Top Banner */}
      <div className="bg-gradient-to-r from-amber-600 to-orange-600 text-white px-4 py-2 text-center text-sm font-bold tracking-wide">
        Now booking executive workshops. Limited slots remaining.
      </div>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 relative overflow-hidden">
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900 border border-slate-800 text-amber-500 font-bold tracking-wider text-xs uppercase mb-8">
            <span className="animate-pulse">●</span> Strategic Workshop
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter leading-tight mb-6 text-white">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-orange-600">
              The Swarm Effect®
            </span>
            <br />
            Win Buy-In Fast
          </h1>

          <p className="text-xl md:text-2xl text-slate-400 max-w-3xl mx-auto leading-relaxed mb-3">
            A Strategic Narrative Workshop for Leaders and Teams Who Need Their Message to Move People
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-12">
            <button className="px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-600 text-white font-bold rounded-sm hover:scale-105 transition-transform shadow-xl shadow-amber-500/20">
              Schedule a 20 Minute Discovery Call
            </button>
            <button className="px-8 py-4 border border-amber-500/30 text-amber-400 font-bold rounded-sm hover:bg-amber-500/10 transition-all">
              Download the Workshop Overview
            </button>
          </div>
        </div>
      </section>

      {/* The Real Problem */}
      <section className="py-20 px-6 bg-slate-900/50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-8 text-white">
            The real problem
          </h2>

          <div className="space-y-6">
            <div className="text-2xl font-bold text-slate-200 leading-relaxed">
              Most leaders and teams communicate with information.
            </div>

            <div className="inline-block px-6 py-4 bg-amber-500/10 border border-amber-500/30 rounded-lg">
              <p className="text-2xl font-bold text-amber-400">
                Very few create belief.
              </p>
            </div>

            <p className="text-xl text-slate-400 leading-relaxed">
              That gap slows decisions, stalls strategy, and kills momentum. Your team works hard. But without buy-in, nothing moves.
            </p>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-12 border-y border-slate-900 bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-sm uppercase tracking-widest text-slate-500 mb-6 font-medium">Trusted by leaders at</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12 opacity-70">
            <div className="text-lg md:text-xl font-bold tracking-tight text-slate-300">ASTRAZENECA</div>
            <div className="text-lg md:text-xl font-bold tracking-tight text-slate-300">RED BULL</div>
            <div className="text-lg md:text-xl font-bold tracking-tight text-slate-300">GARTNER</div>
            <div className="text-lg md:text-xl font-bold tracking-tight text-slate-300">NASA</div>
            <div className="text-lg md:text-xl font-bold tracking-tight text-slate-300">more</div>
          </div>
        </div>
      </section>

      {/* Why This Matters Now */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-white">
            Why this matters now
          </h2>

          <div className="space-y-8">
            <div className="bg-slate-900 rounded-xl p-8 border border-slate-800">
              <h3 className="text-xl font-bold text-white mb-3">Information overload, clarity starved</h3>
              <p className="text-slate-400 leading-relaxed">
                Teams today are flooded with information but starving for clarity. AI is speeding everything up and increasing output everywhere, but it is also creating communication that feels generic, forgettable, and less human.
              </p>
            </div>

            <div className="bg-slate-900 rounded-xl p-8 border border-slate-800">
              <h3 className="text-xl font-bold text-white mb-3">Messages that blur together</h3>
              <p className="text-slate-400 leading-relaxed">
                Most internal messages now sound the same. They blur together. They disappear fast. Leaders need communication that feels real, clear, and worth paying attention to.
              </p>
            </div>

            <div className="bg-amber-500/10 rounded-xl p-8 border border-amber-500/20">
              <h3 className="text-xl font-bold text-white mb-3">Without clarity, nothing moves</h3>
              <p className="text-amber-200 leading-relaxed">
                Without that clarity, alignment drags, decisions stall, and opportunities die.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* We Understand The Challenge */}
      <section className="py-20 px-6 bg-slate-900/50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-8 text-white">
            We understand the challenge
          </h2>

          <div className="space-y-6 text-slate-300 leading-relaxed">
            <p>
              We know how frustrating it is when your message does not move people. Most leaders were never taught how to communicate in a way others believe.
            </p>

            <p>
              For more than a decade, I have coached executives, technical teams, and TED speakers across global organizations. The Swarm Effect® was built from that experience.
            </p>
          </div>
        </div>
      </section>

      {/* What Leaders Say */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center text-white">
            What leaders say
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, idx) => (
              <div
                key={idx}
                onMouseEnter={() => setHoveredTestimonial(idx)}
                onMouseLeave={() => setHoveredTestimonial(null)}
                className="bg-slate-900 rounded-2xl p-8 border border-slate-800 hover:border-amber-500/50 transition-all cursor-pointer transform hover:scale-105 duration-300"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className={`w-12 h-12 ${testimonial.color} rounded-full flex items-center justify-center text-white font-bold text-lg`}>
                    {testimonial.initials}
                  </div>
                </div>

                <p className="text-lg font-bold text-white leading-relaxed">
                  "{testimonial.quote}"
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The Plan */}
      <section className="py-20 px-6 bg-slate-900">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center text-white">
            The plan
          </h2>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Left Column */}
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-amber-500 text-white flex items-center justify-center font-bold flex-shrink-0 mt-1">
                  1
                </div>
                <div>
                  <h3 className="font-bold text-white text-lg mb-2">Schedule a short discovery call</h3>
                  <p className="text-slate-400">Understand your communication challenges and goals</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-amber-500 text-white flex items-center justify-center font-bold flex-shrink-0 mt-1">
                  2
                </div>
                <div>
                  <h3 className="font-bold text-white text-lg mb-2">Run the Swarm Effect® Workshop with your team</h3>
                  <p className="text-slate-400">Hands-on training and real-time coaching</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-amber-500 text-white flex items-center justify-center font-bold flex-shrink-0 mt-1">
                  3
                </div>
                <div>
                  <h3 className="font-bold text-white text-lg mb-2">Use the system to drive faster decisions and strong alignment</h3>
                  <p className="text-slate-400">Apply the framework to your key initiatives</p>
                </div>
              </div>
            </div>

            {/* Right Column - Benefits Summary */}
            <div className="bg-gradient-to-br from-amber-500/10 to-orange-600/10 rounded-2xl p-10 border border-amber-500/20 flex flex-col justify-center">
              <p className="text-2xl font-bold text-white mb-2">Clear, simple, zero friction.</p>
              <p className="text-slate-300 mb-8 leading-relaxed">
                No complex processes. No performance theater. Just practical narrative structure that works in real meetings, town halls, and presentations.
              </p>
              <div className="inline-flex items-center gap-2 text-amber-400 font-bold">
                <CheckCircle2 className="w-5 h-5" />
                <span>Ready to transform your communication?</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What This Workshop Gives You */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-white">
            What this workshop gives you
          </h2>

          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {benefits.map((benefit, idx) => (
              <div key={idx} className="flex gap-3">
                <CheckCircle2 className="w-6 h-6 text-amber-500 flex-shrink-0 mt-1" />
                <p className="text-lg text-slate-200 font-medium">{benefit}</p>
              </div>
            ))}
          </div>

          <div className="bg-slate-900 rounded-xl p-8 border border-slate-800">
            <p className="text-xl text-slate-300">
              <span className="font-bold text-white">This is not performance.</span> This is narrative structure that makes ideas stick and decisions happen.
            </p>
          </div>
        </div>
      </section>

      {/* Case Study - Daryl Davis */}
      <section className="py-20 px-6 bg-slate-900/50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-10 text-white">
            A case study at the top 0.001 percent of all TEDx talks
          </h2>

          <div className="bg-slate-900 rounded-2xl overflow-hidden border border-slate-800">
            <div className="grid md:grid-cols-3 gap-8 p-8 md:p-12">
              <div className="md:col-span-2">
                <h3 className="text-2xl font-bold text-white mb-4">
                  Daryl Davis: The Power of Transformational Communication
                </h3>

                <p className="text-slate-300 leading-relaxed mb-4">
                  Daryl Davis used the Swarm Effect® principles for his TEDx talk. It became one of the top 0.001 percent of all TEDx talks worldwide with millions of views.
                </p>

                <p className="text-slate-300 leading-relaxed mb-6">
                  <span className="font-bold text-amber-400">When the narrative is right, people pay attention and engage.</span>
                </p>

                <a
                  href="https://www.ted.com/talks/daryl_davis_why_i_as_a_black_man_attend_kkk_rallies"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-amber-500/20 border border-amber-500/30 text-amber-400 font-bold rounded-sm hover:bg-amber-500/30 transition-all"
                >
                  Watch the Talk
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>

              <div className="flex items-center justify-center">
                <div className="w-full aspect-video rounded-lg overflow-hidden border border-slate-700">
                  <img
                    src="https://i3.ytimg.com/vi/ORp3q1Oaezw/maxresdefault.jpg"
                    alt="Daryl Davis TEDx Talk"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What Life Looks Like After */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-white">
            What life looks like after the workshop
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            {afterWorkshop.map((item, idx) => (
              <div key={idx} className="flex gap-4 items-start">
                <div className="w-6 h-6 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 flex items-center justify-center flex-shrink-0 mt-1">
                  <CheckCircle2 className="w-4 h-4 text-white" />
                </div>
                <p className="text-lg text-slate-200 font-medium pt-0.5">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What Happens If Nothing Changes */}
      <section className="py-20 px-6 bg-slate-900">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-white">
            What happens if nothing changes
          </h2>

          <div className="space-y-6 mb-12">
            {doNothingCosts.map((item, idx) => (
              <div key={idx} className="flex gap-4 items-start p-6 bg-slate-950 rounded-lg border border-slate-800 hover:border-red-500/30 transition-all">
                <AlertCircle className="w-6 h-6 text-red-500 flex-shrink-0 mt-0.5" />
                <p className="text-lg text-slate-200 font-medium">{item}</p>
              </div>
            ))}
          </div>

          <div className="bg-red-500/10 rounded-xl p-8 border border-red-500/20">
            <p className="text-2xl font-bold text-white mb-2">
              Buy-in is not optional.
            </p>
            <p className="text-xl text-red-200">
              It is the lever that moves everything else.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8 text-white">
            Let's build your buy-in narrative
          </h2>
          <p className="text-xl text-slate-400 mb-12">
            If communication is slowing you down, this workshop will help.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button className="px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-600 text-white font-bold rounded-sm hover:scale-105 transition-transform shadow-xl shadow-amber-500/20 inline-flex items-center justify-center gap-2">
              Schedule a 20 Minute Discovery Call
              <ArrowRight className="w-5 h-5" />
            </button>
            <button className="px-8 py-4 border border-amber-500/30 text-amber-400 font-bold rounded-sm hover:bg-amber-500/10 transition-all">
              Request a Workshop Overview
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-slate-950 text-slate-600 text-center text-sm border-t border-slate-900">
        <div className="flex items-center justify-center gap-2 mb-4 opacity-50">
          <Zap className="w-5 h-5" />
          <span className="font-bold tracking-tighter">SWARM EFFECT</span>
        </div>
        <p>© {new Date().getFullYear()} The Swarm Effect®. All rights reserved.</p>
      </footer>
    </div>
  );
}
