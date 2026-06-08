import React from 'react';
import { Clock, Activity, Flame, Dumbbell, ChevronRight } from 'lucide-react';

export default function HeroSection() {
    return (
        <section className="relative min-h-screen pt-16 pb-12 sm:pt-32 sm:pb-24 flex items-center overflow-hidden bg-[#0a0a0a] text-white">
            {/* Side Vertical Labels (PREV / NEXT) */}
            <div className="absolute left-6 top-1/2 -translate-y-1/2 hidden xl:flex flex-col gap-10 items-center justify-center text-gray-600 text-[11px] font-bold tracking-[0.5em] select-none uppercase opacity-60">
                <span className="[writing-mode:vertical-lr] rotate-180">P</span>
                <span className="[writing-mode:vertical-lr] rotate-180">R</span>
                <span className="[writing-mode:vertical-lr] rotate-180">E</span>
                <span className="[writing-mode:vertical-lr] rotate-180">V</span>
            </div>
            <div className="absolute right-6 top-1/2 -translate-y-1/2 hidden xl:flex flex-col gap-10 items-center justify-center text-gray-600 text-[11px] font-bold tracking-[0.5em] select-none uppercase opacity-60">
                <span className="[writing-mode:vertical-lr] rotate-180">N</span>
                <span className="[writing-mode:vertical-lr] rotate-180">E</span>
                <span className="[writing-mode:vertical-lr] rotate-180">X</span>
                <span className="[writing-mode:vertical-lr] rotate-180">T</span>
            </div>

            {/* Background Glow */}
            {/* Increased intensity to match the reference image */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#ccff00]/25 via-[#0a0a0a] to-[#0a0a0a] -z-10"></div>

            <div className="container mx-auto px-6 relative z-10 text-center flex flex-col items-center">

                {/* Title - Adjusted colors to match off-white/greenish tint in reference */}
                <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight mb-4 leading-[1.08] select-none text-[#f2f5e9]">
                    Transform <span className="text-[#ccff00]">Your</span> Body,<br />
                    Conquer <span className="text-[#ccff00]">Your</span> Limits
                </h1>

                {/* Main Composition Container */}
                <div className="relative w-full max-w-5xl mx-auto h-[450px] sm:h-[550px] lg:h-[600px] mt-6 sm:mt-12 flex justify-center items-end">

                    {/* Focused Radial backdrop behind athlete's center mass */}
                    <div className="absolute inset-x-0 bottom-0 mx-auto w-[300px] sm:w-[450px] lg:w-[550px] h-[300px] sm:h-[450px] lg:h-[550px] bg-[#ccff00]/10 rounded-full blur-3xl -z-10 pointer-events-none"></div>

                    {/* Main Athlete Image */}
                    <div className="absolute inset-x-0 bottom-0 mx-auto h-[135%] w-auto max-w-[90%] sm:max-w-[80%] flex justify-center items-end pointer-events-none select-none overflow-hidden z-10">
                        <img
                            alt="Muscular Athlete"
                            className="object-contain object-bottom h-full w-auto filter brightness-90 contrast-110 mix-blend-lighten"
                            src="/home.png"
                        />
                    </div>

                    {/* ======== FLOATING STATS BADGES — MATCHING THE REFERENCE ======== */}

                    {/* Badge 1: Top Left (Hours 1.5) */}
                    <div className="absolute top-[6%] left-[2%] sm:left-[8%] lg:left-[10%] z-20 animate-[float_6s_ease-in-out_infinite]">
                        {/* Card */}
                        <div className="relative bg-[#2F302A] px-6 py-4 rounded-2xl flex flex-col items-center gap-2 select-none border border-[#ccff00]/20 shadow-[0_4px_30px_rgba(0,0,0,0.8)] hover:border-[#ccff00]/60 transition-all duration-300"
                            style={{ transform: 'rotate(-25deg)' }}
                        >
                            <div className="bg-[#ccff00] p-2 rounded-xl text-black flex items-center justify-center shadow-[0_0_10px_rgba(204,255,0,0.3)]">
                                <Clock className="w-6 h-6 stroke-[2.5]" />
                            </div>
                            <div className="text-center">
                                <p className="text-[10px] font-semibold text-gray-400 tracking-widest uppercase">Hours</p>
                                <p className="font-extrabold text-2xl text-white leading-tight mt-0.5">1.5</p>
                            </div>
                        </div>
                    </div>

                    {/* Badge 2: Top Right (Poses 20) */}
                    <div className="absolute top-[6%] right-[2%] sm:right-[8%] lg:right-[10%] z-20 animate-[float_6s_ease-in-out_infinite_0.8s]">
                        <div className="relative bg-[#2F302A] px-6 py-4 rounded-2xl flex flex-col items-center gap-2 select-none border border-[#ccff00]/20 shadow-[0_4px_30px_rgba(0,0,0,0.8)] hover:border-[#ccff00]/60 transition-all duration-300"
                            style={{ transform: 'rotate(25deg)' }}
                        >
                            <div className="bg-[#ccff00] p-2 rounded-xl text-black flex items-center justify-center shadow-[0_0_10px_rgba(204,255,0,0.3)]">
                                <Activity className="w-6 h-6 stroke-[2.5]" />
                            </div>
                            <div className="text-center">
                                <p className="text-[10px] font-semibold text-gray-400 tracking-widest uppercase">Poses</p>
                                <p className="font-extrabold text-2xl text-white leading-tight mt-0.5">20</p>
                            </div>
                        </div>
                    </div>

                    {/* Badge 3: Bottom Left (Kcal 550) */}
                    <div className="absolute bottom-[25%] left-[0%] sm:left-[4%] lg:left-[5%] z-20 animate-[float_6s_ease-in-out_infinite_1.6s]">
                        <div className="relative bg-[#2F302A] px-6 py-4 rounded-2xl flex flex-col items-center gap-2 select-none border border-[#ccff00]/20 shadow-[0_4px_30px_rgba(0,0,0,0.8)] hover:border-[#ccff00]/60 transition-all duration-300"
                            style={{ transform: 'rotate(-40deg)' }}
                        >
                            <div className="bg-[#ccff00] p-2 rounded-xl text-black flex items-center justify-center shadow-[0_0_10px_rgba(204,255,0,0.3)]">
                                <Flame className="w-6 h-6 stroke-[2.5]" />
                            </div>
                            <div className="text-center">
                                <p className="text-[10px] font-semibold text-gray-400 tracking-widest uppercase">Kcal</p>
                                <p className="font-extrabold text-2xl text-white leading-tight mt-0.5">550</p>
                            </div>
                        </div>
                    </div>

                    {/* Badge 4: Bottom Right (Sets 5) */}
                    <div className="absolute bottom-[25%] right-[0%] sm:right-[4%] lg:right-[5%] z-20 animate-[float_6s_ease-in-out_infinite_2.4s]">
                        <div className="relative bg-[#2F302A] px-6 py-4 rounded-2xl flex flex-col items-center gap-2 select-none border border-[#ccff00]/20 shadow-[0_4px_30px_rgba(0,0,0,0.8)] hover:border-[#ccff00]/60 transition-all duration-300"
                            style={{ transform: 'rotate(40deg)' }}
                        >
                            <div className="bg-[#ccff00] p-2 rounded-xl text-black flex items-center justify-center shadow-[0_0_10px_rgba(204,255,0,0.3)]">
                                <Dumbbell className="w-6 h-6 stroke-[2.5]" />
                            </div>
                            <div className="text-center">
                                <p className="text-[10px] font-semibold text-gray-400 tracking-widest uppercase">Sets</p>
                                <p className="font-extrabold text-2xl text-white leading-tight mt-0.5">5</p>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Elements: Left (Customer Count) */}
                    <div className="absolute -bottom-4 left-4 z-20 sm:left-0 flex items-center gap-4 bg-[#1a1a1a]/90 backdrop-blur-xl px-5 py-3 rounded-full border border-[#ccff00]/15 shadow-[0_8px_32px_rgba(0,0,0,0.6)]">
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

                    {/* Bottom Elements: Right (Let's Start Button) */}
                    <a
                        href="#service"
                        className="absolute -bottom-4 right-4 z-20 sm:right-0 bg-[#ccff00] text-[#0a0a0a] px-8 py-4 rounded-full font-extrabold text-base hover:bg-[#d4ff00] transition-colors flex items-center gap-2 group shadow-[0_0_20px_rgba(204,255,0,0.3)]"
                    >
                        Let's Start
                        {/* Visual 3 arrows to match reference style */}
                        <div className="flex gap-0.5 group-hover:translate-x-1.5 transition-transform">
                            <ChevronRight className="w-4 h-4 stroke-[3]" />
                            <ChevronRight className="w-4 h-4 stroke-[3]" />
                        </div>
                    </a>

                </div>
            </div>
        </section>
    );
}