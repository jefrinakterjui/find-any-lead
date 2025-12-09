"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FiArrowLeft, FiCheckCircle, FiArrowUpRight, FiPlus, FiMinus } from "react-icons/fi";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

interface ServiceData {
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  benefits: string[];
  icon?: React.ReactNode;
}

const serviceFaqs: Record<string, { question: string; answer: string }[]> = {
  "Email Deliverability Consulting + Management": [
    {
      question: "Why are my emails landing in spam?",
      answer: "Spam issues usually stem from poor domain reputation, improper DNS authentication (SPF, DKIM, DMARC), or sending content that triggers spam filters. We audit all these factors to find the root cause."
    },
    {
      question: "How long does it take to fix deliverability?",
      answer: "Typically, we see significant improvements within 2-4 weeks. This allows time for technical fixes to propagate and for the 'warming up' process to restore your sender reputation with ISPs."
    },
    {
      question: "Do you guarantee inbox placement?",
      answer: "While no one can strictly guarantee 100% inbox placement due to changing algorithms, we guarantee that our protocols will maximize your score. Our clients typically maintain a 95%+ inbox rate after our remediation."
    }
  ],
  "Email Infrastructure Setup + Management": [
    {
      question: "How many emails can I send daily with this system?",
      answer: "Our standard infrastructure is built to handle 1,000 to 50,000+ emails per day, depending on your needs. We scale the number of domains and inboxes to ensure volume never hurts deliverability."
    },
    {
      question: "Do I own the domains and accounts?",
      answer: "Yes, absolutely. You retain 100% ownership of all assets. We set everything up in your name, so you have complete control over your data and infrastructure."
    },
    {
      question: "Which email providers do you use?",
      answer: "We primarily use Google Workspace (G Suite) and Microsoft Outlook 365, as they have the highest trust scores with receiving servers. We can also configure SMTP servers for specific use cases."
    }
  ],
  "Lead List Generation Systems Setup": [
    {
      question: "Where do you source the data?",
      answer: "We aggregate data from multiple premium sources including LinkedIn Sales Navigator, Apollo, and proprietary databases. We then waterfall this data through verification tools to ensure accuracy."
    },
    {
      question: "How accurate are the emails?",
      answer: "We aim for 97%+ validity. Our system automatically verifies every email address in real-time before it is added to your list, removing invalid or risky catch-all addresses."
    },
    {
      question: "Can I export leads to my CRM?",
      answer: "Yes, the system we build integrates with major CRMs like HubSpot, Salesforce, and Pipedrive. You can set it to automatically push verified leads into your pipeline."
    }
  ],
  "Hyper-Targeted Contact List Building": [
    {
      question: "Is this process manual or automated?",
      answer: "This service uses a human-in-the-loop approach. While we use tools to gather initial data, our research team manually verifies phone numbers and specific data points to ensure zero bounce rates."
    },
    {
      question: "What information do you provide per contact?",
      answer: "We typically provide First Name, Last Name, Job Title, Company Name, Verified Email, LinkedIn URL, and Direct Dial Mobile Number. We can also add custom fields based on your request."
    },
    {
      question: "What is the turnaround time?",
      answer: "For a standard list of 500 verified contacts, the turnaround time is usually 48-72 hours. We prioritize accuracy over speed to ensure you don't waste time calling wrong numbers."
    }
  ]
};

const defaultFaqs = [
  {
    question: "How do we get started?",
    answer: "Simply book a strategy call with our team. We'll analyze your current situation and recommend the best path forward."
  },
  {
    question: "Do you offer white-label services?",
    answer: "Yes, we partner with many agencies to provide white-label backend fulfillment. Check our 'For Agencies' page for more details."
  },
  {
    question: "What is your pricing model?",
    answer: "We offer both project-based setups and monthly retainers depending on the service. We can provide a custom quote after our initial discovery call."
  }
];

export default function ServiceDetails({ service }: { service: ServiceData }) {
  const headerRef = useRef(null);
  const contentRef = useRef(null);
  const sidebarRef = useRef(null);
  const faqRef = useRef(null);

  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const currentFaqs = serviceFaqs[service.title] || defaultFaqs;

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header Animation
      const tl = gsap.timeline();
      tl.from(".breadcrumb-anim", { y: -20, opacity: 0, duration: 0.6, ease: "power2.out" })
        .from(".title-anim", { y: 30, opacity: 0, duration: 0.8, ease: "power3.out" }, "-=0.4")
        .from(".subtitle-anim", { y: 20, opacity: 0, duration: 0.8, ease: "power3.out" }, "-=0.6");

      // Content Animation
      gsap.from(contentRef.current, {
        scrollTrigger: { trigger: contentRef.current, start: "top 80%" },
        y: 40, opacity: 0, duration: 0.8, ease: "power3.out"
      });

      // FAQ Animation
      gsap.from(faqRef.current, {
        scrollTrigger: { trigger: faqRef.current, start: "top 85%" },
        y: 30, opacity: 0, duration: 0.8, ease: "power3.out"
      });

      // Sidebar Animation
      gsap.from(sidebarRef.current, {
        scrollTrigger: { trigger: sidebarRef.current, start: "top 80%" },
        x: 40, opacity: 0, duration: 0.8, delay: 0.2, ease: "power3.out"
      });
      
    }, headerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="bg-white min-h-screen">
      <section ref={headerRef} className="relative pt-40 pb-24 px-6 bg-slate-50 border-b border-slate-100 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:24px_24px]" />
        
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-br from-blue-500/5 to-purple-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />

        <div className="max-w-6xl mx-auto relative z-10">
          <Link 
            href="/services" 
            className="breadcrumb-anim inline-flex items-center text-sm font-medium text-slate-500 hover:text-slate-900 mb-8 transition-colors group"
          >
            <FiArrowLeft className="mr-2 group-hover:-translate-x-1 transition-transform" />
            Back to All Services
          </Link>
          
          <div className="max-w-4xl">
            <h1 className="title-anim text-5xl md:text-7xl font-bold tracking-tight leading-[1.05] mb-8 text-transparent bg-clip-text bg-gradient-to-br from-slate-900 via-slate-700 to-primary">
              {service.title}
            </h1>
            <p className="subtitle-anim text-xl md:text-2xl text-slate-500 font-medium max-w-2xl leading-relaxed">
              {service.subtitle}
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-16">
          
          <div className="lg:col-span-8">
            <div ref={contentRef} className="prose prose-lg prose-slate max-w-none text-slate-600 leading-8 mb-20">
              <p className="text-lg mb-12 font-sans">{service.description}</p>
              
              <h3 className="text-2xl font-bold text-slate-900 mb-8 tracking-tight">How we drive results</h3>
              <div className="grid md:grid-cols-2 gap-6 not-prose">
                {service.features.map((feature, idx) => (
                  <div key={idx} className="p-6 rounded-2xl bg-white border border-slate-100 shadow-sm hover:border-slate-200 hover:shadow-md transition-all">
                    <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-900 mb-4">
                      <FiCheckCircle className="w-5 h-5" />
                    </div>
                    <span className="font-semibold text-slate-900 block">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <div ref={faqRef} className="pt-10 border-t border-slate-100">
                <h3 className="text-2xl font-bold text-slate-900 mb-8 tracking-tight">Common Questions</h3>
                <div className="space-y-4">
                    {currentFaqs.map((faq, idx) => {
                        const isOpen = openFaqIndex === idx;
                        return (
                            <div 
                                key={idx} 
                                className={cn(
                                    "border rounded-2xl transition-all duration-300 overflow-hidden",
                                    isOpen ? "border-slate-300 bg-slate-50/50" : "border-slate-100 bg-white hover:border-slate-200"
                                )}
                            >
                                <button
                                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                                    className="w-full flex items-center justify-between p-6 text-left"
                                >
                                    <span className={cn("font-bold text-lg", isOpen ? "text-primary" : "text-slate-900")}>
                                        {faq.question}
                                    </span>
                                    <span className={cn(
                                        "flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300",
                                        isOpen ? "bg-primary text-white rotate-180" : "bg-slate-100 text-slate-500"
                                    )}>
                                        {isOpen ? <FiMinus className="w-4 h-4" /> : <FiPlus className="w-4 h-4" />}
                                    </span>
                                </button>
                                <div 
                                    className={cn(
                                        "overflow-hidden transition-all duration-300 ease-in-out",
                                        isOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
                                    )}
                                >
                                    <div className="p-6 pt-0 text-slate-600 leading-relaxed">
                                        {faq.answer}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
          </div>

          <div ref={sidebarRef} className="lg:col-span-4 relative">
            <div className="sticky top-32">
              <div className="bg-slate-900 rounded-3xl p-8 text-white shadow-2xl shadow-slate-200/50 overflow-hidden relative">
                <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/20 rounded-full blur-[80px] -mr-32 -mt-32 pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-500/20 rounded-full blur-[80px] -ml-32 -mb-32 pointer-events-none" />

                <h3 className="text-xl font-bold mb-8 relative z-10">Why partner with us?</h3>
                <ul className="space-y-6 mb-10 relative z-10">
                  {service.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex gap-4">
                      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-xs font-bold border border-white/20">
                        {idx + 1}
                      </span>
                      <span className="text-slate-300 text-sm font-medium leading-relaxed">{benefit}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-8 border-t border-white/10 relative z-10">
                  <p className="text-slate-400 text-xs uppercase tracking-widest font-bold mb-4">
                    Ready to scale?
                  </p>
                  <Button 
                    asChild 
                    size="lg" 
                    className="w-full bg-white text-slate-900 hover:bg-slate-100 font-bold h-12 rounded-full text-base transition-all hover:scale-[1.02] active:scale-[0.98]"
                  >
                    <Link href="/booking">
                      Book Your Strategy Call <FiArrowUpRight className="ml-2" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}