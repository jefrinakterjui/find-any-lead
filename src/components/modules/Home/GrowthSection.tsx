"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FiArrowRight, FiCheckCircle } from "react-icons/fi";
import { Button } from "@/components/ui/button";

gsap.registerPlugin(ScrollTrigger);

export default function GrowthSection() {
  const containerRef = useRef(null);
  const imageWrapperRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(imageWrapperRef.current, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
        },
        x: -50,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
      });

      gsap.from(contentRef.current, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
        },
        x: 50,
        opacity: 0,
        duration: 1.2,
        delay: 0.2,
        ease: "power3.out",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          <div ref={imageWrapperRef} className="relative pl-8 pb-8">
            <div className="absolute top-0 left-0 w-3/4 h-3/4 bg-primary/10 rounded-tl-[3rem] -z-10" />
            <div className="absolute bottom-0 right-0 w-2/3 h-2/3 bg-slate-900 rounded-br-[3rem] -z-10 translate-x-4 translate-y-4" />
            
            <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-slate-200 border border-slate-100 bg-white">
                <div className="aspect-[4/3] relative">
                    <Image
                        src="/growth.jpg"
                        alt="Growth Strategy Team"
                        fill
                        className="object-cover hover:scale-105 transition-transform duration-700"
                    />
                </div>
                
                <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-sm p-4 rounded-xl shadow-lg border border-slate-100 max-w-[200px]">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Success Rate</p>
                    <div className="flex items-end gap-2">
                        <span className="text-3xl font-bold text-slate-900">98%</span>
                        <span className="text-emerald-500 font-bold text-sm mb-1.5">▲ Trending</span>
                    </div>
                </div>
            </div>
          </div>

          <div ref={contentRef} className="lg:pr-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 mb-6">
              <span className="w-2 h-2 rounded-full bg-primary" />
              <span className="text-xs font-bold tracking-widest text-primary uppercase">
                Why Choose Us
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight leading-[1.1] mb-6">
              We turn cold leads into <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-700">
                predictable revenue.
              </span>
            </h2>

            <p className="text-lg text-slate-600 leading-relaxed mb-8">
              You want more than just open rates. You want conversations that drive sales, build trust, and create lasting growth. We craft cold email strategies that boost visibility, attract the right decision-makers, and deliver measurable B2B success.
            </p>

            <div className="space-y-4 mb-10">
                {[
                    "Data-driven prospect targeting",
                    "Inbox rotation & reputation management",
                    "High-converting copywriting"
                ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                        <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                            <FiCheckCircle className="w-4 h-4" />
                        </div>
                        <span className="text-slate-700 font-medium">{item}</span>
                    </div>
                ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                    asChild 
                    size="lg" 
                    className="bg-primary hover:bg-blue-700 text-white rounded-full px-8 h-12 text-base font-semibold shadow-lg shadow-blue-500/20"
                >
                    <Link href="/booking">
                        Start Growing <FiArrowRight className="ml-2 w-4 h-4" />
                    </Link>
                </Button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}