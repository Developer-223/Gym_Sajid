"use client";

import React, { useState } from "react";
import {
  Activity,
  Menu,
  X,
  Clock,
  PersonStanding,
  Flame,
  Dumbbell,
  Apple,
  Award,
  Crown,
  Users,
  Zap,
  Activity as HeartPulse, // Using Activity alias for cardio
  Timer,
  ArrowUpRight,
  ChevronRight,
  ChevronLeft,
  Quote,
  Star,
} from "lucide-react";
import Image from "next/image";
import HeroSection from "./Home";

export default function FitusionLanding() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeServiceTab, setActiveServiceTab] = useState(1); // 1 = Cardio, 2 = Strength, 3 = Fat Loss, 4 = HIIT
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  // Testimonials Data
  const testimonials = [
    {
      name: "Marcus Johnson",
      location: "LA, USA",
      rating: 5,
      image: "/div1.jpeg",
      quote: "I lost 30 lbs in 4 months with Sajid Gym's personalized training program. The coaches pushed me beyond what I thought was possible. Best investment I've ever made in my health."
    },
    {
      name: "Alex Rivera",
      location: "NY, USA",
      rating: 5,
      image: "/div2.jpeg",
      quote: "After years of inconsistent workouts, Sajid Gym gave me structure and accountability. I've hit PRs on every lift and my deadlift went from 225 to 405 in under a year."
    },
    {
      name: "Daniel Carter",
      location: "TX, USA",
      rating: 5,
      image: "/div3.jpeg",
      quote: "The gym floor is always clean, equipment is top-notch, and the trainers actually care about your form. It's not just a gym — it's a community that holds you accountable."
    }
  ];

  const handleNextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrevTestimonial = () => {
    setActiveTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <div className="relative min-h-screen bg-[#0a0a0a] text-white selection:bg-[#ccff00] selection:text-black">
      {/* HEADER */}
      <header className="fixed top-0 w-full z-50 bg-[#0a0a0a]/90 backdrop-blur-md border-b border-white/5 py-4">
        <div className="container mx-auto px-6 flex justify-between items-center">
          {/* Logo */}
          <a className="flex items-center gap-2 text-2xl font-bold tracking-tighter hover:opacity-95 transition-opacity" href="#">
            <div className="w-8 h-8 bg-[#ccff00] rounded-tl-xl rounded-br-xl flex items-center justify-center text-black">
              <Activity className="w-5 h-5 stroke-[2.5]" />
            </div>
            <span className="font-extrabold">Sajid Gym</span>
          </a>

          {/* Navigation */}
          <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-gray-300">
            <a className="hover:text-[#ccff00] transition-colors text-[#ccff00]" href="#">Home</a>
            <a className="hover:text-[#ccff00] transition-colors" href="#about">About</a>
            <a className="hover:text-[#ccff00] transition-colors" href="#features">Programs</a>
            <a className="hover:text-[#ccff00] transition-colors" href="#service">Services</a>
            <a className="hover:text-[#ccff00] transition-colors" href="#exercise">Training</a>
          </nav>

          {/* CTAs */}
          <div className="hidden md:flex items-center gap-4">
            <a className="px-5 py-2.5 rounded-full bg-[#ccff00] text-black hover:bg-white transition-all text-sm font-semibold shadow-md shadow-[#ccff00]/15" href="#contact">
              Join Now
            </a>
            <a className="px-5 py-2.5 rounded-full border border-white/25 text-white hover:border-[#ccff00] hover:text-[#ccff00] transition-all text-sm font-semibold" href="#service">
              Free Trial
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden text-white p-2 hover:bg-white/5 rounded-full transition-colors"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation Dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 w-full bg-[#0a0a0a] border-b border-white/10 px-6 py-8 flex flex-col gap-6 animate-in fade-in slide-in-from-top-5 duration-300">
            <nav className="flex flex-col gap-4 text-lg font-medium text-gray-300">
              <a onClick={() => setMobileMenuOpen(false)} className="hover:text-[#ccff00] transition-colors" href="#">Home</a>
              <a onClick={() => setMobileMenuOpen(false)} className="hover:text-[#ccff00] transition-colors" href="#about">About</a>
              <a onClick={() => setMobileMenuOpen(false)} className="hover:text-[#ccff00] transition-colors" href="#features">Programs</a>
              <a onClick={() => setMobileMenuOpen(false)} className="hover:text-[#ccff00] transition-colors" href="#service">Services</a>
              <a onClick={() => setMobileMenuOpen(false)} className="hover:text-[#ccff00] transition-colors" href="#exercise">Training</a>
            </nav>
            <div className="flex flex-col gap-4 pt-4 border-t border-white/5">
              <a onClick={() => setMobileMenuOpen(false)} className="w-full text-center px-5 py-3 rounded-full bg-[#ccff00] text-black font-semibold" href="#contact">
                Join Now
              </a>
              <a onClick={() => setMobileMenuOpen(false)} className="w-full text-center px-5 py-3 rounded-full border border-white/20 text-white font-semibold" href="#service">
                Free Trial
              </a>
            </div>
          </div>
        )}
      </header>

      <main>
        {/* HERO SECTION */}
        {/* <section className="relative min-h-screen pt-32 pb-24 flex items-center overflow-hidden">
          <div className="absolute left-6 top-1/2 -translate-y-1/2 hidden xl:flex flex-col gap-10 items-center justify-center text-gray-500 text-xs font-black tracking-[0.5em] select-none uppercase">
            <span className="[writing-mode:vertical-lr] rotate-180">P</span>
            <span className="[writing-mode:vertical-lr] rotate-180">R</span>
            <span className="[writing-mode:vertical-lr] rotate-180">E</span>
            <span className="[writing-mode:vertical-lr] rotate-180">V</span>
          </div>
          <div className="absolute right-6 top-1/2 -translate-y-1/2 hidden xl:flex flex-col gap-10 items-center justify-center text-gray-500 text-xs font-black tracking-[0.5em] select-none uppercase">
            <span className="[writing-mode:vertical-lr] rotate-180">N</span>
            <span className="[writing-mode:vertical-lr] rotate-180">E</span>
            <span className="[writing-mode:vertical-lr] rotate-180">X</span>
            <span className="[writing-mode:vertical-lr] rotate-180">T</span>
          </div>

          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#ccff00]/10 via-[#0a0a0a] to-[#0a0a0a] -z-10"></div>

          <div className="container mx-auto px-6 relative z-10 text-center flex flex-col items-center">
            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight mb-4 leading-[1.08] select-none">
              Sculpt <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ccff00] to-[#99cc00] filter drop-shadow-[0_0_10px_rgba(204,255,0,0.15)] font-black">Your</span> Body,<br />
              Elevate <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ccff00] to-[#99cc00] filter drop-shadow-[0_0_10px_rgba(204,255,0,0.15)] font-black">Your</span> Spirit
            </h1>

            <div className="relative w-full max-w-4xl mx-auto h-[450px] sm:h-[550px] lg:h-[600px] mt-12 flex justify-center items-end">

              <div className="absolute inset-x-0 bottom-0 mx-auto w-[300px] sm:w-[450px] lg:w-[550px] h-[300px] sm:h-[450px] lg:h-[550px] bg-[#ccff00]/5 rounded-full blur-3xl -z-10 pointer-events-none"></div>
              <div className="absolute inset-x-0 bottom-0 mx-auto h-[115%] w-auto max-w-[90%] sm:max-w-[80%] flex justify-center items-end pointer-events-none select-none overflow-hidden">
                <img
                  alt="Muscular Athlete"
                  className="object-contain object-bottom h-full w-auto mask-hero-athlete filter brightness-95 contrast-105"
                  src="/home.png"
                />
              </div>


              <div className="absolute top-[6%] left-[2%] sm:left-[8%] lg:left-[10%] animate-[float_6s_ease-in-out_infinite]">
                <div className="absolute inset-0 bg-[#ccff00]/10 rounded-3xl blur-xl scale-110"></div>
                <div className="relative bg-gradient-to-b from-[#585B4C] to-[#292927] backdrop-blur-xl px-6 py-5 rounded-2xl flex flex-col items-center gap-3 select-none border-x border-t border-b-0 border-[#ccff00]/30 shadow-[0_4px_30px_rgba(0,0,0,0.4)] hover:border-[#ccff00]/60 hover:shadow-[0_4px_40px_rgba(204,255,0,0.15)] transition-all duration-300"
                  style={{ transform: 'rotate(-8deg)' }}
                >
                  <div className="bg-[#ccff00] p-2.5 rounded-xl text-black flex items-center justify-center shadow-lg shadow-[#ccff00]/30">
                    <Clock className="w-5 h-5 stroke-[2.5]" />
                  </div>
                  <div className="text-center">
                    <p className="text-[10px] font-semibold text-gray-300 tracking-widest uppercase">Hours</p>
                    <p className="font-extrabold text-2xl text-white leading-tight mt-0.5">1.5</p>
                  </div>
                </div>
              </div>

              <div className="absolute top-[6%] right-[2%] sm:right-[8%] lg:right-[10%] animate-[float_6s_ease-in-out_infinite_0.8s]">
                <div className="absolute inset-0 bg-[#ccff00]/10 rounded-3xl blur-xl scale-110"></div>
                <div className="relative bg-gradient-to-b from-[#585B4C] to-[#292927] backdrop-blur-xl px-6 py-5 rounded-2xl flex flex-col items-center gap-3 select-none border-x border-t border-b-0 border-[#ccff00]/30 shadow-[0_4px_30px_rgba(0,0,0,0.4)] hover:border-[#ccff00]/60 hover:shadow-[0_4px_40px_rgba(204,255,0,0.15)] transition-all duration-300"
                  style={{ transform: 'rotate(8deg)' }}
                >
                  <div className="bg-[#ccff00] p-2.5 rounded-xl text-black flex items-center justify-center shadow-lg shadow-[#ccff00]/30">
                    <PersonStanding className="w-5 h-5 stroke-[2.5]" />
                  </div>
                  <div className="text-center">
                    <p className="text-[10px] font-semibold text-gray-300 tracking-widest uppercase">Poses</p>
                    <p className="font-extrabold text-2xl text-white leading-tight mt-0.5">20</p>
                  </div>
                </div>
              </div>

              <div className="absolute bottom-[25%] left-[0%] sm:left-[4%] lg:left-[5%] animate-[float_6s_ease-in-out_infinite_1.6s]">
                <div className="absolute inset-0 bg-[#ccff00]/10 rounded-3xl blur-xl scale-110"></div>
                <div className="relative bg-gradient-to-b from-[#585B4C] to-[#292927] backdrop-blur-xl px-6 py-5 rounded-2xl flex flex-col items-center gap-3 select-none border-x border-t border-b-0 border-[#ccff00]/30 shadow-[0_4px_30px_rgba(0,0,0,0.4)] hover:border-[#ccff00]/60 hover:shadow-[0_4px_40px_rgba(204,255,0,0.15)] transition-all duration-300"
                  style={{ transform: 'rotate(-6deg)' }}
                >
                  <div className="bg-[#ccff00] p-2.5 rounded-xl text-black flex items-center justify-center shadow-lg shadow-[#ccff00]/30">
                    <Flame className="w-5 h-5 stroke-[2.5]" />
                  </div>
                  <div className="text-center">
                    <p className="text-[10px] font-semibold text-gray-300 tracking-widest uppercase">Kcal</p>
                    <p className="font-extrabold text-2xl text-white leading-tight mt-0.5">550</p>
                  </div>
                </div>
              </div>

              <div className="absolute bottom-[25%] right-[0%] sm:right-[4%] lg:right-[5%] animate-[float_6s_ease-in-out_infinite_2.4s]">
                <div className="absolute inset-0 bg-[#ccff00]/10 rounded-3xl blur-xl scale-110"></div>
                <div className="relative bg-gradient-to-b from-[#585B4C] to-[#292927] backdrop-blur-xl px-6 py-5 rounded-2xl flex flex-col items-center gap-3 select-none border-x border-t border-b-0 border-[#ccff00]/30 shadow-[0_4px_30px_rgba(0,0,0,0.4)] hover:border-[#ccff00]/60 hover:shadow-[0_4px_40px_rgba(204,255,0,0.15)] transition-all duration-300"
                  style={{ transform: 'rotate(6deg)' }}
                >
                  <div className="bg-[#ccff00] p-2.5 rounded-xl text-black flex items-center justify-center shadow-lg shadow-[#ccff00]/30">
                    <Dumbbell className="w-5 h-5 stroke-[2.5]" />
                  </div>
                  <div className="text-center">
                    <p className="text-[10px] font-semibold text-gray-300 tracking-widest uppercase">Sets</p>
                    <p className="font-extrabold text-2xl text-white leading-tight mt-0.5">5</p>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-4 left-4 sm:left-0 flex items-center gap-4 bg-[#1a1a1a]/90 backdrop-blur-xl px-5 py-3 rounded-full border border-[#ccff00]/20 shadow-[0_8px_32px_rgba(0,0,0,0.4)]">
                <div className="flex -space-x-3.5">
                  <img alt="User" className="w-10 h-10 rounded-full border-2 border-[#1a1a1a] object-cover" src="/div1.jpeg" />
                  <img alt="User" className="w-10 h-10 rounded-full border-2 border-[#1a1a1a] object-cover" src="/div2.jpeg" />
                  <img alt="User" className="w-10 h-10 rounded-full border-2 border-[#1a1a1a] object-cover" src="/div3.jpeg" />
                </div>
                <div className="text-left">
                  <p className="font-extrabold text-lg leading-none text-[#ccff00]">12k+</p>
                  <p className="text-[10px] font-semibold text-gray-400 mt-0.5">Happy Spirits</p>
                </div>
              </div>

              <a
                href="#service"
                className="absolute -bottom-4 right-4 sm:right-0 bg-[#ccff00] text-black px-7 py-4 rounded-full font-extrabold text-base hover:bg-white transition-colors flex items-center gap-2 group shadow-lg shadow-[#ccff00]/20"
              >
                Let&apos;s Start
                <ChevronRight className="w-5 h-5 stroke-[2.5] group-hover:translate-x-1.5 transition-transform" />
              </a>

            </div>
          </div>
        </section> */}
        <HeroSection />

        <section id="about" className="py-14 sm:py-28">
          <div className="container mx-auto px-6 max-w-5xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-extrabold mb-4 leading-tight">
                Built to Push<br />
                <span className="text-[#ccff00]">Your Limits Further</span>
              </h2>
              <p className="text-gray-400 text-sm sm:text-base">More than a gym — we&apos;re your training ground for peak performance, strength, and total-body transformation.</p>
            </div>

            <div className="bg-[#161616] rounded-3xl p-8 lg:p-10 border border-[#262626] flex flex-col md:flex-row items-center gap-12 relative overflow-hidden">
              <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 z-10 w-full">
                {[
                  { icon: Apple, text: "Custom Meal Plans" },
                  { icon: Award, text: "Certified Coaches" },
                  { icon: Activity, text: "Performance Tracking" },
                  { icon: Crown, text: "VIP Membership" },
                  { icon: Users, text: "Group Classes" },
                  { icon: Zap, text: "Recovery & Mobility Lab" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4 py-2">
                    <item.icon className="text-[#ccff00] w-6 h-6 stroke-[1.8] shrink-0" />
                    <span className="font-semibold text-sm sm:text-base whitespace-nowrap">{item.text}</span>
                  </div>
                ))}
              </div>

              <div className="flex-1 relative h-72 sm:h-80 w-full rounded-2xl overflow-hidden border border-white/5 dark-transparent-image-container group">
                <img
                  alt="Athlete Pose"
                  className="absolute inset-0 w-full h-full object-cover dark-transparent-image"
                  src="/hero.jpeg"
                />
                <div className="absolute inset-0 bg-gradient-to-l from-transparent to-[#161616]"></div>
              </div>
            </div>
          </div>
        </section>

        <section id="service" className="py-12 sm:py-24 bg-[#0a0a0a] border-t border-white/5">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-extrabold mb-4 leading-tight">
                Our Training<br />
                <span className="text-[#ccff00]">Programs & Services</span>
              </h2>
              <p className="text-gray-400 max-w-2xl mx-auto text-sm sm:text-base">
                From high-intensity circuits to focused strength work, every program is designed by certified coaches to deliver real, measurable results.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Card 1: Cardio Training */}
              <div
                onClick={() => setActiveServiceTab(1)}
                className={`bg-[#161616] p-8 rounded-3xl cursor-pointer border card-hover flex flex-col items-start group transition-all duration-300 ${activeServiceTab === 1 ? 'border-[#ccff00]/60 shadow-[0_0_30px_rgba(204,255,0,0.08)]' : 'border-[#262626]'}`}
              >
                <div className={`p-3 rounded-xl mb-6 transition-colors duration-300 ${activeServiceTab === 1 ? 'bg-[#ccff00]/15 text-[#ccff00]' : 'bg-[#0a0a0a] text-gray-400 group-hover:bg-[#ccff00]/10 group-hover:text-[#ccff00]'}`}>
                  <HeartPulse className="w-7 h-7 stroke-[2]" />
                </div>
                <h3 className="text-xl font-extrabold mb-3 group-hover:text-[#ccff00] transition-colors">Cardio & Conditioning</h3>
                <p className="text-gray-400 text-sm mb-8 flex-grow leading-relaxed">Treadmill intervals, rowing sprints, and assault bike circuits — build an engine that never quits. Burn 500–800 cal per session.</p>
                <button className={`text-[10px] font-black uppercase tracking-widest px-5 py-2.5 rounded-full transition-colors self-end ${activeServiceTab === 1 ? 'bg-[#ccff00] text-black' : 'bg-[#0a0a0a] text-[#ccff00] border border-[#ccff00]/25 group-hover:bg-[#ccff00] group-hover:text-black group-hover:border-transparent'}`}>
                  See Plan
                </button>
              </div>

              {/* Card 2: Strength Build (Primary/Active by default) */}
              <div
                onClick={() => setActiveServiceTab(2)}
                className={`bg-[#161616] p-8 rounded-3xl cursor-pointer border card-hover flex flex-col items-start group relative overflow-hidden transition-all duration-300 ${activeServiceTab === 2 ? 'border-[#ccff00]/60 shadow-[0_0_30px_rgba(204,255,0,0.08)]' : 'border-[#262626]'}`}
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#ccff00]/5 rounded-full blur-3xl"></div>
                <div className={`p-3 rounded-xl mb-6 transition-colors duration-300 ${activeServiceTab === 2 ? 'bg-[#ccff00]/15 text-[#ccff00]' : 'bg-[#0a0a0a] text-gray-400 group-hover:bg-[#ccff00]/10 group-hover:text-[#ccff00]'}`}>
                  <Dumbbell className="w-7 h-7 stroke-[2]" />
                </div>
                <h3 className="text-xl font-extrabold mb-3 group-hover:text-[#ccff00] transition-colors">Strength & Power</h3>
                <p className="text-gray-400 text-sm mb-8 flex-grow leading-relaxed">Squat racks, deadlift platforms, and Olympic bars — progressive overload programs for beginners to competitive lifters.</p>
                <button className={`text-[10px] font-black uppercase tracking-widest px-5 py-2.5 rounded-full transition-colors self-end ${activeServiceTab === 2 ? 'bg-[#ccff00] text-black' : 'bg-[#0a0a0a] text-[#ccff00] border border-[#ccff00]/25 group-hover:bg-[#ccff00] group-hover:text-black group-hover:border-transparent'}`}>
                  See Plan
                </button>
              </div>

              {/* Card 3: Fat Loss */}
              <div
                onClick={() => setActiveServiceTab(3)}
                className={`bg-[#161616] p-8 rounded-3xl cursor-pointer border card-hover flex flex-col items-start group transition-all duration-300 ${activeServiceTab === 3 ? 'border-[#ccff00]/60 shadow-[0_0_30px_rgba(204,255,0,0.08)]' : 'border-[#262626]'}`}
              >
                <div className={`p-3 rounded-xl mb-6 transition-colors duration-300 ${activeServiceTab === 3 ? 'bg-[#ccff00]/15 text-[#ccff00]' : 'bg-[#0a0a0a] text-gray-400 group-hover:bg-[#ccff00]/10 group-hover:text-[#ccff00]'}`}>
                  <Flame className="w-7 h-7 stroke-[2]" />
                </div>
                <h3 className="text-xl font-extrabold mb-3 group-hover:text-[#ccff00] transition-colors">Body Transformation</h3>
                <p className="text-gray-400 text-sm mb-8 flex-grow leading-relaxed">12-week body recomp programs combining resistance training, nutrition coaching, and weekly check-ins to shed fat and build lean muscle.</p>
                <button className={`text-[10px] font-black uppercase tracking-widest px-5 py-2.5 rounded-full transition-colors self-end ${activeServiceTab === 3 ? 'bg-[#ccff00] text-black' : 'bg-[#0a0a0a] text-[#ccff00] border border-[#ccff00]/25 group-hover:bg-[#ccff00] group-hover:text-black group-hover:border-transparent'}`}>
                  See Plan
                </button>
              </div>

              {/* Card 4: HIIT Workouts */}
              <div
                onClick={() => setActiveServiceTab(4)}
                className={`bg-[#161616] p-8 rounded-3xl cursor-pointer border card-hover flex flex-col items-start group transition-all duration-300 ${activeServiceTab === 4 ? 'border-[#ccff00]/60 shadow-[0_0_30px_rgba(204,255,0,0.08)]' : 'border-[#262626]'}`}
              >
                <div className={`p-3 rounded-xl mb-6 transition-colors duration-300 ${activeServiceTab === 4 ? 'bg-[#ccff00]/15 text-[#ccff00]' : 'bg-[#0a0a0a] text-gray-400 group-hover:bg-[#ccff00]/10 group-hover:text-[#ccff00]'}`}>
                  <Timer className="w-7 h-7 stroke-[2]" />
                </div>
                <h3 className="text-xl font-extrabold mb-3 group-hover:text-[#ccff00] transition-colors">HIIT & CrossFit</h3>
                <p className="text-gray-400 text-sm mb-8 flex-grow leading-relaxed">30-minute high-intensity classes with kettlebells, box jumps, and battle ropes. Maximum output, minimum time — results in weeks, not months.</p>
                <button className={`text-[10px] font-black uppercase tracking-widest px-5 py-2.5 rounded-full transition-colors self-end ${activeServiceTab === 4 ? 'bg-[#ccff00] text-black' : 'bg-[#0a0a0a] text-[#ccff00] border border-[#ccff00]/25 group-hover:bg-[#ccff00] group-hover:text-black group-hover:border-transparent'}`}>
                  See Plan
                </button>
              </div>
            </div>

            {/* Pagination Tabs */}
            <div className="flex justify-center gap-3 mt-12">
              {[1, 2, 3, 4].map((num) => (
                <button
                  key={num}
                  onClick={() => setActiveServiceTab(num)}
                  className={`w-3.5 h-3.5 rounded-full transition-all duration-300 ${activeServiceTab === num ? 'bg-[#ccff00] scale-125' : 'bg-gray-600 hover:bg-gray-400'}`}
                ></button>
              ))}
            </div>
          </div>
        </section>

        {/* WORKOUT GALLERY */}
        <section id="features" className="py-12 sm:py-24">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-extrabold mb-4 leading-tight">
                Our Signature<br />
                <span className="text-[#ccff00]">Workout Programs</span>
              </h2>
              <p className="text-gray-400 max-w-2xl mx-auto text-sm sm:text-base">
                Structured programs built by elite coaches. Whether you&apos;re a beginner or an advanced athlete, we have the right plan to crush your goals.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { title: "Barbell Strength", img: "/div1.jpeg" },
                { title: "Kettlebell Circuits", img: "/div2.jpeg" },
                { title: "Cardio Shred", img: "/div3.jpeg" },
                { title: "Hypertrophy Lab", img: "/div4.jpeg" },
                { title: "Functional Fitness", img: "/div6.jpeg" },
                { title: "Core & Mobility", img: "/hero.jpeg" },
              ].map((item, idx) => (
                <div key={idx} className="group cursor-pointer">
                  {/* Dark & Transparent image container */}
                  <div className="relative overflow-hidden rounded-2xl mb-4 border border-[#262626] group-hover:border-[#ccff00] transition-colors dark-transparent-image-container">
                    <div className="absolute top-0 right-0 w-14 h-14 bg-[#ccff00] clip-triangle z-10 flex items-start justify-end p-2.5 opacity-0 group-hover:opacity-100 transition-opacity">
                      <ArrowUpRight className="text-black w-5 h-5 stroke-[2.5]" />
                    </div>
                    <img
                      alt={item.title}
                      className="w-full h-64 object-cover dark-transparent-image transform group-hover:scale-105 duration-500"
                      src={item.img}
                    />
                  </div>
                  <h3 className="text-xl font-bold text-center group-hover:text-[#ccff00] transition-colors">{item.title}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* EXPERIENCE SECTION */}
        <section id="exercise" className="py-12 sm:py-24 bg-[#0a0a0a] border-t border-white/5">
          <div className="container mx-auto px-6 max-w-6xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-extrabold mb-4 leading-tight">
                Train With<br />
                <span className="text-[#ccff00]">World-Class Equipment</span>
              </h2>
              <p className="text-gray-400 max-w-2xl mx-auto text-sm sm:text-base">
                10,000 sq ft of premium floor space, Rogue & Hammer Strength equipment, and dedicated zones for every training style.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Featured Card 1 */}
              <div className="bg-[#161616] rounded-3xl overflow-hidden border border-[#262626] flex flex-col md:flex-row relative group hover:border-[#ccff00]/40 transition-colors">
                <div className="w-full md:w-1/2 dark-transparent-image-container h-80 md:h-auto overflow-hidden">
                  <img
                    alt="Endurance Evolution"
                    className="w-full h-full object-cover object-top dark-transparent-image group-hover:scale-105 duration-500"
                    src="/div4.jpeg"
                  />
                </div>
                <div className="p-8 flex flex-col justify-center w-full md:w-1/2 relative">
                  <h3 className="text-2xl font-bold text-[#ccff00] mb-4">Endurance Zone</h3>
                  <p className="text-sm text-gray-400 mb-8 leading-relaxed">
                    Assault bikes, Concept2 rowers, ski ergs, and treadmills with incline training. Build cardiovascular power that carries into every aspect of your life.
                  </p>
                  <button className="bg-[#ccff00] text-black px-6 py-2.5 rounded-full font-bold text-xs self-start hover:bg-white transition-colors">
                    Read More
                  </button>
                  {/* Floating glass element */}
                  <div className="absolute bottom-4 right-4 bg-[#0a0a0a]/80 backdrop-blur-md border border-white/10 px-4 py-3 rounded-2xl flex items-center gap-3">
                    <div className="bg-[#ccff00]/15 p-2 rounded-xl text-[#ccff00]">
                      <HeartPulse className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-extrabold text-sm leading-none">95</p>
                      <p className="text-[9px] text-gray-400 uppercase tracking-widest mt-0.5">BPM</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Featured Card 2 */}
              <div className="bg-[#161616] rounded-3xl overflow-hidden border border-[#262626] flex flex-col md:flex-row-reverse relative group hover:border-[#ccff00]/40 transition-colors">
                <div className="w-full md:w-1/2 dark-transparent-image-container h-80 md:h-auto overflow-hidden">
                  <img
                    alt="Speed Surge"
                    className="w-full h-full object-cover object-top dark-transparent-image group-hover:scale-105 duration-500"
                    src="/div6.jpeg"
                  />
                </div>
                <div className="p-8 flex flex-col justify-center w-full md:w-1/2 relative">
                  <h3 className="text-2xl font-bold text-[#ccff00] mb-4">Free Weights Arena</h3>
                  <p className="text-sm text-gray-400 mb-8 leading-relaxed">
                    Dumbbells from 5–150 lbs, calibrated plates, power racks, and competition benches. Your playground for progressive overload and serious gains.
                  </p>
                  <button className="bg-[#ccff00] text-black px-6 py-2.5 rounded-full font-bold text-xs self-start hover:bg-white transition-colors">
                    Read More
                  </button>
                  {/* Floating glass element */}
                  <div className="absolute bottom-4 right-4 md:right-auto md:left-4 bg-[#0a0a0a]/80 backdrop-blur-md border border-white/10 px-4 py-3 rounded-2xl flex items-center gap-3">
                    <div className="bg-[#ccff00]/15 p-2 rounded-xl text-[#ccff00]">
                      <Zap className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-extrabold text-sm leading-none">1024</p>
                      <p className="text-[9px] text-gray-400 uppercase tracking-widest mt-0.5">Steps</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* TRAINERS SECTION */}
        <section className="py-12 sm:py-24">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-extrabold mb-4 leading-tight">
                Meet Your<br />
                <span className="text-[#ccff00]">Elite Coaching Team</span>
              </h2>
              <p className="text-gray-400 max-w-2xl mx-auto text-sm sm:text-base">
                NASM, ACE, and CSCS certified. Our coaches bring 10+ years of experience training athletes, competitors, and everyday lifters.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              {[
                { name: "Coach Marcus — Strength", img: "/trainer1.jpeg" },
                { name: "Coach Sarah — HIIT & Cardio", img: "/trainer2.jpeg" },
                { name: "Coach Jake — Body Recomp", img: "/y8ntoyqg24y8bwrxxcnn.jpeg" }
              ].map((trainer, idx) => (
                <div key={idx} className="text-center group">
                  <div className="overflow-hidden rounded-2xl mb-4 bg-gradient-to-t from-[#ccff00]/10 to-transparent border border-white/5 group-hover:border-[#ccff00]/30 transition-colors dark-transparent-image-container">
                    <img
                      alt={trainer.name}
                      className="w-full object-cover dark-transparent-image group-hover:scale-105 duration-500"
                      src={trainer.img}
                    />
                  </div>
                  <h3 className="text-xl font-extrabold group-hover:text-[#ccff00] transition-colors">{trainer.name}</h3>
                </div>
              ))}
            </div>

            {/* Slider decoration */}
            <div className="flex justify-center gap-4">
              <div className="w-2 h-8 bg-[#ccff00] rounded-full rotate-[30deg]"></div>
              <div className="w-2 h-8 bg-gray-700 rounded-full rotate-[30deg]"></div>
              <div className="w-2 h-8 bg-gray-700 rounded-full rotate-[30deg]"></div>
            </div>
          </div>
        </section>

        {/* TESTIMONIALS SECTION */}
        <section className="py-12 sm:py-24 bg-[#0a0a0a] border-y border-white/5 overflow-hidden">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-extrabold mb-4 leading-tight">
                Real Members,<br />
                <span className="text-[#ccff00]">Real Transformations</span>
              </h2>
              <p className="text-gray-400 text-sm sm:text-base">Don&apos;t take our word for it — hear from the members who&apos;ve transformed their bodies and lives at Sajid Gym.</p>
            </div>

            <div className="flex flex-col lg:flex-row items-center gap-12 relative max-w-5xl mx-auto">

              {/* Main Testimonial Image Focus */}
              <div className="w-full lg:w-1/2 relative dark-transparent-image-container rounded-3xl overflow-hidden border border-white/5">
                <img
                  alt={testimonials[activeTestimonial].name}
                  className="w-full object-cover h-[350px] sm:h-[450px] dark-transparent-image"
                  src={testimonials[activeTestimonial].image}
                />

                {/* Quote Glass Card */}
                <div className="absolute bottom-6 right-6 left-6 md:-right-12 lg:-right-20 md:left-auto bg-[#161616]/95 backdrop-blur-md p-6 rounded-2xl border border-white/10 md:w-96 shadow-2xl z-20">
                  <Quote className="text-[#ccff00]/40 w-8 h-8 mb-4 stroke-[2]" />
                  <p className="text-sm sm:text-base text-gray-200 mb-6 italic leading-relaxed">
                    &quot;{testimonials[activeTestimonial].quote}&quot;
                  </p>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-extrabold text-[#ccff00]">{testimonials[activeTestimonial].name}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{testimonials[activeTestimonial].location}</p>
                    </div>
                    <div className="flex gap-1 text-[#ccff00]">
                      {Array.from({ length: testimonials[activeTestimonial].rating }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Slider thumbnails of other users */}
              <div className="w-full lg:w-1/2 flex gap-4 pl-0 lg:pl-32 justify-center lg:justify-start">
                {testimonials.map((t, idx) => {
                  if (idx === activeTestimonial) return null;
                  return (
                    <div
                      key={idx}
                      onClick={() => setActiveTestimonial(idx)}
                      className="relative group cursor-pointer opacity-40 hover:opacity-100 transition-opacity w-28 sm:w-36 rounded-2xl overflow-hidden border border-white/5 dark-transparent-image-container"
                    >
                      <img
                        alt={t.name}
                        className="w-full h-32 sm:h-44 object-cover dark-transparent-image"
                        src={t.image}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 to-transparent rounded-2xl flex items-end p-4">
                        <p className="text-xs sm:text-sm font-bold text-[#ccff00]">{t.name}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Navigation controls */}
              <div className="absolute top-1/2 -translate-y-1/2 right-0 hidden xl:flex flex-col gap-3 z-30">
                <button
                  onClick={handlePrevTestimonial}
                  className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:border-[#ccff00] hover:text-[#ccff00] transition-colors bg-[#0a0a0a]/50"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={handleNextTestimonial}
                  className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:border-[#ccff00] hover:text-[#ccff00] transition-colors bg-[#0a0a0a]/50"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

            </div>
          </div>
        </section>

        {/* CTA NEWSLETTER SECTION */}
        <section id="contact" className="py-12 sm:py-24">
          <div className="container mx-auto px-6 max-w-5xl">
            <div className="bg-[#ccff00] rounded-[2.5rem] p-10 sm:p-14 text-center text-black relative overflow-hidden shadow-2xl shadow-[#ccff00]/10">
              {/* Subtle background grid pattern */}
              <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#000_1.2px,transparent_1.2px)] [background-size:24px_24px]"></div>

              <div className="relative z-10 max-w-2xl mx-auto">
                <h2 className="text-3xl sm:text-5xl font-black mb-4 leading-none tracking-tight">Start Your Transformation Today</h2>
                <p className="mb-8 font-medium text-gray-800 text-sm sm:text-base opacity-90 max-w-lg mx-auto">
                  Get your free 7-day trial pass, personalized workout plan, and body composition analysis. No commitment required.
                </p>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    alert("Thank you for joining our community!");
                  }}
                  className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
                >
                  <input
                    required
                    className="flex-1 rounded-full px-6 py-3.5 border-none focus:ring-2 focus:ring-black outline-none bg-white text-black font-semibold text-sm placeholder-gray-500"
                    placeholder="Enter your email for a free trial..."
                    type="email"
                  />
                  <button
                    className="bg-black text-[#ccff00] px-8 py-3.5 rounded-full font-extrabold text-sm hover:bg-gray-900 transition-colors whitespace-nowrap shadow-lg shadow-black/10"
                    type="submit"
                  >
                    Claim Free Pass
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-[#0f0f0f] pt-20 pb-8 border-t border-white/5 text-gray-400">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16 pb-12 border-b border-white/5">
            {/* Brand column */}
            <div className="text-center md:text-left">
              <a className="flex items-center justify-center md:justify-start gap-2 text-2xl font-bold tracking-tighter mb-4 text-[#ccff00]" href="#">
                <div className="w-8 h-8 bg-[#ccff00] rounded-tl-xl rounded-br-xl flex items-center justify-center text-black">
                  <Activity className="w-5 h-5 stroke-[2.5]" />
                </div>
                <span className="font-extrabold">Sajid Gym</span>
              </a>
              <p className="text-sm text-gray-400 max-w-xs leading-relaxed mx-auto md:mx-0">
                Premium fitness facility with certified coaches, cutting-edge equipment, and programs for every fitness level.
              </p>
            </div>

            {/* Social column */}
            {/* <div className="text-center">
              <p className="font-extrabold mb-5 text-[#ccff00] text-sm uppercase tracking-wider">Follow Us On</p>
              <div className="flex gap-4.5 justify-center">
                <a className="w-11 h-11 bg-[#161616] rounded-full flex items-center justify-center hover:bg-[#ccff00] hover:text-black transition-colors border border-[#262626] text-white" href="#">
                  <Facebook className="w-5 h-5" />
                </a>
                <a className="w-11 h-11 bg-[#161616] rounded-full flex items-center justify-center hover:bg-[#ccff00] hover:text-black transition-colors border border-[#262626] text-white" href="#">
                  <Linkedin className="w-5 h-5" />
                </a>
                <a className="w-11 h-11 bg-[#161616] rounded-full flex items-center justify-center hover:bg-[#ccff00] hover:text-black transition-colors border border-[#262626] text-white" href="#">
                  <Instagram className="w-5 h-5" />
                </a>
                <a className="w-11 h-11 bg-[#161616] rounded-full flex items-center justify-center hover:bg-[#ccff00] hover:text-black transition-colors border border-[#262626] text-white" href="#">
                  <Twitter className="w-5 h-5" />
                </a>
              </div>
            </div> */}

            {/* Contact column */}
            <div className="text-center md:text-right">
              <p className="font-extrabold mb-5 text-[#ccff00] text-sm uppercase tracking-wider">Contact</p>
              <div className="text-sm text-gray-400 space-y-2.5">
                <p>Mon–Fri: 5:00 AM – 11:00 PM</p>
                <p>Sat–Sun: 7:00 AM – 9:00 PM</p>
                <p>E-mail: <span className="text-white hover:text-[#ccff00] cursor-pointer transition-colors">info@Sajid Gym.com</span></p>
              </div>
            </div>
          </div>

          {/* Bottom links and copyright */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
            <div className="flex flex-wrap justify-center gap-6 text-sm">
              <a className="hover:text-[#ccff00] transition-colors" href="#">Home</a>
              <a className="hover:text-[#ccff00] transition-colors" href="#about">About</a>
              <a className="hover:text-[#ccff00] transition-colors" href="#features">Programs</a>
              <a className="hover:text-[#ccff00] transition-colors" href="#service">Services</a>
              <a className="hover:text-[#ccff00] transition-colors" href="#exercise">Training</a>
            </div>
            <p className="text-xs text-gray-500">
              &copy; {new Date().getFullYear()} Sajid Gym. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
