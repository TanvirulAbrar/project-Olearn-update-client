import React from "react";
import { ArrowRight, Sparkles, Zap } from "lucide-react";

const CTASection = () => {
  return (
    <section className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-700 via-indigo-600 to-pink-600"></div>
      <div className="absolute inset-0 bg-gradient-to-tl from-cyan-500/30 via-transparent to-orange-500/30"></div>

      <div className="absolute top-20 left-10 w-96 h-96 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-pink-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse animation-delay-2000"></div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 text-center">
        <div className="inline-block bg-white/10 backdrop-blur-2xl rounded-3xl border border-white/30 shadow-2xl p-12 md:p-20 max-w-5xl mx-auto">
          <div className="inline-flex items-center gap-3 bg-white/20 backdrop-blur rounded-full px-6 py-3 mb-8 border border-white/40">
            <Zap className="w-6 h-6 text-yellow-300 animate-pulse" />
            <span className="text-white font-bold text-lg">
              Limited Time: New Year Launch Offer – 50% OFF Premium Courses!
            </span>
          </div>

          <div className="flex justify-center mb-10">
            <Sparkles className="w-20 h-20 text-yellow-300 animate-spin-slow" />
          </div>

          <h2 className="text-5xl md:text-7xl font-extrabold text-white mb-8 leading-tight">
            Start Learning Today &<br />
            <span className="bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">
              Transform Your Career in 2026
            </span>
          </h2>

          <p className="text-xl md:text-2xl text-white/90 mb-6 max-w-3xl mx-auto">
            Join <span className="font-bold text-yellow-300">15,000+</span>{" "}
            students already mastering in-demand skills with expert-led courses.
          </p>

          <p className="text-lg text-white/80 mb-12">
            No risk — Start free instantly or grab 50% off premium access before
            the offer ends!
          </p>

          <div className="flex flex-col sm:flex-row gap-8 justify-center items-center">
            <a
              href="/signup"
              className="group relative inline-flex items-center px-12 py-7 text-2xl font-black text-indigo-900 bg-white rounded-3xl shadow-2xl overflow-hidden hover:scale-110 hover:shadow-yellow-400/50 transition-all duration-500"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-yellow-300 to-orange-300 opacity-0 group-hover:opacity-50 transition-opacity"></span>
              <span className="relative z-10">Claim 50% Off Now</span>
              <ArrowRight className="ml-4 w-10 h-10 relative z-10 group-hover:translate-x-4 transition-transform duration-300" />
            </a>

            <a
              href="/courses"
              className="inline-flex items-center px-12 py-7 text-xl font-bold text-white border-4 border-white rounded-3xl hover:bg-white/20 backdrop-blur transition-all duration-300"
            >
              Browse Free Courses
            </a>
          </div>

          <p className="text-sm text-white/70 mt-8">
            ⭐ 4.9/5 average rating • Lifetime access • Certificates included
          </p>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
