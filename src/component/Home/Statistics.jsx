import React, { useState, useEffect, useRef } from "react";
import { Users, BookOpen, Clock, Star } from "lucide-react";

const Statistics = () => {
  const [counts, setCounts] = useState({
    students: 0,
    courses: 0,
    hours: 0,
    rating: 0,
  });

  const sectionRef = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;

          const duration = 1800;
          const steps = 80;
          const interval = duration / steps;

          const target = {
            students: 15000,
            courses: 85,
            hours: 500000,
            rating: 4.9,
          };

          let currentStep = 0;
          const timer = setInterval(() => {
            currentStep++;
            const progress = currentStep / steps;

            setCounts({
              students: Math.floor(target.students * easeOutCubic(progress)),
              courses: Math.floor(target.courses * easeOutCubic(progress)),
              hours: Math.floor(target.hours * easeOutCubic(progress)),
              rating: Number(
                (target.rating * easeOutCubic(progress)).toFixed(1)
              ),
            });

            if (currentStep >= steps) clearInterval(timer);
          }, interval);
        }
      },
      { threshold: 0.4 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => observer.disconnect();
  }, []);

  const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

  const stats = [
    {
      icon: Users,
      label: "Happy Students",
      value: counts.students,
      suffix: "+",
    },
    {
      icon: BookOpen,
      label: "Expert Courses",
      value: counts.courses,
      suffix: "+",
    },
    { icon: Clock, label: "Learning Hours", value: counts.hours, suffix: "+" },
    { icon: Star, label: "Average Rating", value: counts.rating, suffix: "★" },
  ];

  return (
    <section
      ref={sectionRef}
      className="py-24 relative overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      }}
    >
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'url(\'data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\')',
          }}
        ></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-extrabold text-white mb-6">
            Join a Thriving Learning Community
          </h2>
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto">
            Thousands of students are already transforming their careers with
            O-Learn
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="relative group">
              <div className="absolute inset-0 bg-white/10 backdrop-blur-md rounded-3xl group-hover:bg-white/20 transition-all duration-500"></div>

              <div className="relative bg-white/5 backdrop-blur-xl rounded-3xl p-10 text-center border border-white/20 shadow-2xl hover:shadow-white/20 transition-all duration-500 hover:-translate-y-3">
                <stat.icon
                  className="w-20 h-20 mx-auto mb-6 text-white/90"
                  strokeWidth={1.8}
                />

                <div className="text-6xl font-black text-white mb-3">
                  {stat.value.toLocaleString()}
                  <span className="text-4xl font-bold">{stat.suffix}</span>
                </div>

                <p className="text-xl font-medium text-white/80">
                  {stat.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Statistics;
