/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FiArrowRight, FiDatabase, FiRefreshCw, FiPhoneCall, FiSearch, FiUserPlus } from "react-icons/fi";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

const offers = [
  {
    title: "Custom List Building Services for Growth",
    description: "Free your sales team to focus on closing deals. With FindAnyLead's expert list-building team, we provide verified B2B prospect lists so your team can maximize efficiency and drive growth. Get started today and see the difference a dedicated team can make.",
    icon: <FiDatabase className="w-8 h-8 text-white" />,
    gradient: "from-blue-500 to-cyan-500",
    link: "/booking"
  },
  {
    title: "Recruiting Contact List Building",
    description: "Source top-tier talent or hiring managers with precision. We build custom contact lists tailored to your specific recruitment needs, verifying every candidate's details to help you fill positions faster and more effectively.",
    icon: <FiUserPlus className="w-8 h-8 text-white" />,
    gradient: "from-pink-500 to-rose-500",
    link: "/booking"
  },
  {
    title: "Keep Your CRM Fresh",
    description: "When contacts switch jobs, your CRM quickly becomes outdated and outreach loses impact. Our expert team manually updates your CRM lists, verifying each contact's current company, job title, email, and phone number. Stay connected with the right people.",
    icon: <FiRefreshCw className="w-8 h-8 text-white" />,
    gradient: "from-indigo-500 to-purple-500",
    link: "/booking"
  },
  {
    title: "Get Decision Maker Email and Phone",
    description: "Our expert team finds CXO email addresses and phone numbers through real-time research. We deliver 97%+ accuracy higher than most tools, ensuring verified contacts that reduce outreach waste and accelerate your pipeline.",
    icon: <FiPhoneCall className="w-8 h-8 text-white" />,
    gradient: "from-emerald-500 to-teal-500",
    link: "/booking"
  },
  {
    title: "Find Direct Clients for Recruiting",
    description: "Job boards often mix postings from companies and staffing agencies, making it hard to find real hiring opportunities. We solve this by filtering out agency postings and delivering a list of direct clients actively seeking talent.",
    icon: <FiSearch className="w-8 h-8 text-white" />,
    gradient: "from-orange-500 to-red-500",
    link: "/booking"
  }
];

export default function Offers() {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray(".offer-card");
      cards.forEach((card: any, i) => {
        gsap.from(card, {
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
          },
          y: 50,
          opacity: 0,
          duration: 0.8,
          delay: i * 0.1,
          ease: "power3.out",
        });
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-24 bg-slate-50 relative overflow-hidden border-t border-slate-200">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
            <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-blue-200/20 rounded-full blur-[100px]" />
            <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-purple-200/20 rounded-full blur-[100px]" />
        </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 shadow-sm mb-6">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-xs font-bold tracking-widest text-slate-600 uppercase">
              What We Offer
            </span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-slate-900 tracking-tight leading-tight">
            Targeted solutions for <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-indigo-600">
              maximum conversion.
            </span>
          </h2>
        </div>

        <div className="space-y-6">
          {offers.map((offer, index) => (
            <div 
                key={index}
                className="offer-card group relative bg-white rounded-3xl p-8 md:p-10 border border-slate-200 shadow-sm hover:shadow-2xl hover:shadow-slate-200/50 hover:border-primary/20 transition-all duration-300 overflow-hidden"
            >
                <div className="grid md:grid-cols-12 gap-8 md:gap-12 items-center">
                    
                    <div className="md:col-span-3 lg:col-span-2 flex justify-center md:justify-start">
                        <div className={cn(
                            "w-20 h-20 md:w-24 md:h-24 rounded-2xl flex items-center justify-center shadow-lg bg-gradient-to-br transform group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500",
                            offer.gradient
                        )}>
                            {offer.icon}
                        </div>
                    </div>

                    <div className="md:col-span-9 lg:col-span-10 text-center md:text-left">
                        <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-primary transition-colors">
                            {offer.title}
                        </h3>
                        <p className="text-slate-600 text-lg leading-relaxed mb-8 font-sans">
                            {offer.description}
                        </p>
                        
                        <div className="flex justify-center md:justify-start">
                            <Link href={offer.link}>
                                <button className="inline-flex items-center gap-2 px-8 py-3 bg-slate-900 text-white rounded-full font-bold text-sm hover:bg-primary transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/30 hover:-translate-y-1">
                                    Book a Call
                                    <FiArrowRight />
                                </button>
                            </Link>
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