import React, { useEffect } from "react";
import { useParams, useLocation } from "react-router";
import { scroller } from "react-scroll";
import { motion } from "framer-motion";
import {
  Users,
  Mail,
  Briefcase,
  BookOpen,
  ChevronDown,
  Contact,
} from "lucide-react";
import { Link } from "react-scroll";
import AboutUs from "./AboutUs";
import Careers from "./Careers";
import BlogTeaser from "./BlogTeaser";
import Contacts from "./Contacts";
// import AboutUs from "./company/AboutUs";
// import Contact from "./company/Contact";
// import Careers from "./company/Careers";
// import BlogTeaser from "./company/BlogTeaser";

const Company = () => {
  const { id } = useParams();
  const location = useLocation();

  useEffect(() => {
    const targetId = id || location.hash.replace("#", "");
    if (targetId) {
      scroller.scrollTo(targetId, {
        smooth: true,
        duration: 800,
        offset: -100,
      });
    }
  }, [id, location]);

  const companySections = [
    {
      id: "about",
      title: "About Us",
      description:
        "Discover our mission to make quality education accessible to everyone, anytime, anywhere.",
      icon: Users,
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      id: "contact",
      title: "Contact",
      description:
        "Get in touch with our team for support, partnerships, or any inquiries.",
      icon: Mail,
      gradient: "from-purple-500 to-indigo-500",
    },
    {
      id: "careers",
      title: "Careers",
      description:
        "Join our passionate team and help shape the future of online learning.",
      icon: Briefcase,
      gradient: "from-green-500 to-emerald-500",
    },
    {
      id: "blog",
      title: "Blog",
      description:
        "Read our latest articles, tips, and insights on education and technology.",
      icon: BookOpen,
      gradient: "from-pink-500 to-rose-500",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 opacity-70"></div>
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-extrabold text-gray-900 mb-6"
          >
            Company Center
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto"
          >
            Learn more about O-Learn, meet our team, get in touch, explore
            careers, and stay inspired with our blog.
          </motion.p>
          <ChevronDown className="w-12 h-12 mx-auto mt-8 text-indigo-400 animate-bounce" />
        </div>
      </section>

      {/* Cards Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {companySections.map((section) => (
              <motion.div
                key={section.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="group"
              >
                <Link
                  to={section.id}
                  smooth={true}
                  duration={800}
                  offset={-100}
                >
                  <div className="relative bg-white rounded-3xl shadow-lg hover:shadow-2xl border border-gray-100 overflow-hidden transition-all duration-500 hover:-translate-y-3 cursor-pointer">
                    <div
                      className={`absolute top-0 left-0 w-full h-2 bg-gradient-to-r ${section.gradient}`}
                    ></div>
                    <div className="p-10">
                      <div
                        className={`inline-flex p-5 rounded-2xl bg-gradient-to-br ${section.gradient} mb-8 shadow-lg`}
                      >
                        <section.icon
                          className="w-10 h-10 text-white"
                          strokeWidth={2}
                        />
                      </div>
                      <h3 className="text-3xl font-bold text-gray-900 mb-4">
                        {section.title}
                      </h3>
                      <p className="text-lg text-gray-600 mb-8">
                        {section.description}
                      </p>
                      <div className="flex items-center text-indigo-600 font-semibold">
                        Explore Section
                        <ChevronDown className="ml-2 w-6 h-6 group-hover:translate-y-1 transition" />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/*  Sections */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-32">
          <div id="about">
            <AboutUs />
          </div>
          <div id="contact">
            <Contacts />
          </div>
          <div id="careers">
            <Careers />
          </div>
          <div id="blog">
            <BlogTeaser />
          </div>
        </div>
      </section>

      {/* Note */}
      <section className="py-16 bg-gray-100">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-lg text-gray-700">
            O-Learn © {new Date().getFullYear()} — Empowering learners worldwide
          </p>
        </div>
      </section>
    </div>
  );
};

export default Company;
