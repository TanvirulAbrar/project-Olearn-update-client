import React from "react";
import { UserPlus, Search, PlayCircle, Award } from "lucide-react";

const HowItWorks = () => {
  const steps = [
    {
      number: "01",
      title: "Sign Up for Free",
      description:
        "Create your account in seconds—no credit card required. Get instant access to free courses and previews.",
      Icon: UserPlus,
      gradient: "from-purple-500 to-pink-500",
    },
    {
      number: "02",
      title: "Browse & Enroll",
      description:
        "Explore hundreds of courses by category. Enroll in any course with one click—free or premium.",
      Icon: Search,
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      number: "03",
      title: "Learn at Your Pace",
      description:
        "Watch high-quality videos, complete quizzes, and work on hands-on projects. Learn anytime, anywhere.",
      Icon: PlayCircle,
      gradient: "from-green-500 to-emerald-500",
    },
    {
      number: "04",
      title: "Earn Your Certificate",
      description:
        "Complete the course and receive a verified certificate to showcase on LinkedIn or your resume.",
      Icon: Award,
      gradient: "from-orange-500 to-red-500",
    },
  ];

  return (
    <section className="py-24 bg-gray-50 relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6">
            How O-Learn Works
          </h2>
          <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto">
            Start learning in just a few simple steps—no complicated setup
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="group relative">
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-24 left-full w-full h-0.5 bg-gradient-to-r from-transparent via-gray-300 to-transparent -translate-y-1/2 -z-10"></div>
              )}

              <div className="relative bg-white/80 backdrop-blur-xl rounded-3xl p-8 shadow-xl border border-white/50 hover:shadow-2xl hover:-translate-y-4 transition-all duration-500">
                <div
                  className={`absolute -top-6 -left-6 text-8xl font-black opacity-20 bg-gradient-to-br ${step.gradient} bg-clip-text text-transparent`}
                >
                  {step.number}
                </div>

                <div
                  className={`inline-flex p-6 rounded-2xl bg-gradient-to-br ${step.gradient} mb-8 shadow-lg`}
                >
                  <step.Icon className="w-12 h-12 text-white" strokeWidth={2} />
                </div>

                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {step.title}
                </h3>
                <p className="text-lg text-gray-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
