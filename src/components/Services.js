
"use client";

import { motion } from "framer-motion";
import {
  LuCode,
  LuShoppingCart,
  LuUserRound,
  LuMonitor,
  LuLayoutDashboard,
  LuServer,
} from "react-icons/lu";

const services = [
  {
    icon: LuCode,
    title: "Web Application Development",
    desc: "We build modern, scalable, and high-performance web applications tailored to your business needs, delivering seamless functionality and user experiences.",
  },
  {
    icon: LuShoppingCart,
    title: "E-Commerce Website Development",
    desc: "We create powerful e-commerce websites with smooth shopping experiences, secure checkout systems, and easy product management to grow your online business.",
  },
  {
    icon: LuUserRound,
    title: "Personal Portfolio Development",
    desc: "We design elegant and professional portfolio websites that showcase your skills, projects, and achievements while building a strong personal brand online.",
  },
  {
    icon: LuMonitor,
    title: "Landing Page Development",
    desc: "We develop visually engaging and conversion-focused landing pages that capture attention, communicate your message, and turn visitors into potential customers.",
  },
  {
    icon: LuLayoutDashboard,
    title: "Dashboard & Admin Panel Development",
    desc: "We build intuitive and powerful admin dashboards that simplify business operations, manage data efficiently, and provide clear insights through organized interfaces.",
  },
  {
    icon: LuServer,
    title: "Backend & API Development",
    desc: "We develop secure, reliable, and scalable backend systems with well-structured APIs to power your applications and ensure smooth data communication.",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-slate-950 py-20 sm:py-24"
    >
      {/* Background Glow */}
      <div className="absolute top-20 left-1/4 w-72 h-72 bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-72 h-72 bg-violet-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-400/10 border border-purple-300/20 text-purple-300 text-xs font-semibold tracking-wider uppercase mb-5">
            Our Services
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
            Digital Solutions That Drive Your Business Forward
          </h2>

          <p className="mt-4 text-slate-400 text-sm sm:text-base lg:text-lg leading-relaxed">
            From creative websites to powerful web applications, we deliver
            innovative digital solutions that help your business grow.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-7 items-stretch">

          {services.map((item, idx) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.08,
                }}
                className="group relative h-full rounded-2xl p-[1px] overflow-hidden"
              >
                {/* Animated Border */}
                <div
                  className="absolute inset-[-100%] opacity-40 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background:
                      "conic-gradient(from 0deg, transparent 0deg, #a78bfa 90deg, transparent 180deg, #c084fc 270deg, transparent 360deg)",
                    animation: "spin 5s linear infinite",
                  }}
                />

                {/* Card */}
                <div className="relative h-full min-h-[310px] sm:min-h-[340px] rounded-2xl bg-gradient-to-br from-[#171329] via-[#100d1e] to-[#0b0a13] px-6 py-8 sm:px-7 sm:py-9 flex flex-col items-center text-center overflow-hidden">

                  {/* Hover Glow */}
                  <div className="absolute -top-20 w-48 h-48 rounded-full bg-purple-500/10 blur-[70px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                  {/* Icon */}
                  <div className="relative z-10 w-16 h-16 rounded-2xl flex items-center justify-center bg-gradient-to-br from-purple-400/20 to-violet-600/10 border border-purple-300/20 text-purple-300 text-3xl mb-6 group-hover:scale-110 group-hover:border-purple-300/50 transition-all duration-300 shrink-0">
                    <Icon />
                  </div>

                  {/* Title */}
                  <h3 className="relative z-10 text-lg sm:text-xl font-bold text-white leading-snug min-h-[56px] flex items-center justify-center mb-4">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="relative z-10 text-slate-400 text-sm leading-7">
                    {item.desc}
                  </p>

                  {/* Bottom Decorative Line */}
                  <div className="mt-auto pt-7 w-full">
                    <div className="w-12 h-[2px] mx-auto rounded-full bg-gradient-to-r from-purple-500 to-violet-300 opacity-40 group-hover:w-20 group-hover:opacity-100 transition-all duration-300" />
                  </div>

                </div>
              </motion.div>
            );
          })}

        </div>
      </div>
    </section>
  );
}
